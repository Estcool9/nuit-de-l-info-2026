import http from "node:http";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { formatTerminalPage } from "./server/terminal.js";
import { healthPayload } from "./server/health.js";

const projectRoot = path.dirname(fileURLToPath(import.meta.url));
const defaultRoot = path.resolve(projectRoot, "dist");
const port = Number(process.env.PORT || 3000);
const text = "text/plain; charset=utf-8";
const json = "application/json; charset=utf-8";

const mime = new Map([
  [".html", "text/html; charset=utf-8"],
  [".js", "text/javascript; charset=utf-8"],
  [".css", "text/css; charset=utf-8"],
  [".svg", "image/svg+xml"],
  [".png", "image/png"],
  [".jpg", "image/jpeg"],
  [".jpeg", "image/jpeg"],
  [".webp", "image/webp"],
  [".ico", "image/x-icon"],
  [".woff2", "font/woff2"],
  [".json", json],
  [".txt", text],
]);

const securityHeaders = {
  "content-security-policy": "default-src 'self'; base-uri 'none'; frame-ancestors 'none'; object-src 'none'; form-action 'none'",
  "x-content-type-options": "nosniff",
  "x-frame-options": "DENY",
  "referrer-policy": "no-referrer",
  "permissions-policy": "camera=(), microphone=(), geolocation=()",
  "cross-origin-resource-policy": "same-origin",
};

async function readJson(relativePath) {
  return JSON.parse(await fs.readFile(path.join(projectRoot, relativePath), "utf8"));
}

async function readRegistry(kind, loadJson) {
  const file = kind === "projects"
    ? "projects/registry.json"
    : "projects/nuit-de-l-info/challenges/catalog.json";
  const data = await loadJson(file);
  const entries = kind === "projects" ? data : data?.challenges;
  const requiredFields = kind === "projects"
    ? ["name", "summary", "route"]
    : ["title", "partner", "summary"];
  if (!Array.isArray(entries) ||
      !entries.every(entry => requiredFields.every(field => typeof entry?.[field] === "string"))) {
    throw new Error("Invalid registry");
  }
  return data;
}

function send(res, status, contentType, body, extraHeaders = {}) {
  res.writeHead(status, {
    ...securityHeaders,
    "content-type": contentType,
    "cache-control": "no-store",
    ...extraHeaders,
  });
  res.end(body);
}

function parsePath(raw) {
  if (!raw?.startsWith("/") || raw.startsWith("//")) return undefined;
  try {
    const pathname = decodeURIComponent(new URL(raw, "http://localhost").pathname);
    return pathname.includes("\0") || pathname.includes("\\") ? undefined : pathname;
  } catch {
    return undefined;
  }
}

function inside(root, target) {
  const relative = path.relative(root, target);
  return relative !== ".." && !relative.startsWith(".." + path.sep) && !path.isAbsolute(relative);
}

function hasAssetFingerprint(file) {
  const name = path.basename(file);
  const extension = path.extname(name);
  if (extension.length < 2 || /[^a-z0-9]/i.test(extension.slice(1))) return false;
  // Inspect the final run of hash characters once, without regex backtracking.
  const suffix = name.slice(0, -extension.length).split(/[^\w-]/).at(-1) ?? "";
  const separator = suffix.indexOf("-");
  return separator !== -1 && suffix.length - separator - 1 >= 8;
}

async function serveHealth(res, root, loadJson) {
  let ready = false;
  try {
    const [realRoot, realIndex] = await Promise.all([
      fs.realpath(root),
      fs.realpath(path.join(root, "index.html")),
      readRegistry("projects", loadJson),
      readRegistry("challenges", loadJson),
    ]);
    ready = inside(realRoot, realIndex) && (await fs.stat(realIndex)).isFile();
  } catch {
    // A missing or unsafe build or unavailable registry must stop the release.
  }
  send(res, ready ? 200 : 503, json, JSON.stringify(healthPayload(undefined, ready)));
}

async function serveRegistry(res, pathname, loadJson) {
  try {
    const kind = pathname.endsWith("/projects") ? "projects" : "challenges";
    const data = await readRegistry(kind, loadJson);
    send(res, 200, json, JSON.stringify(data));
  } catch {
    send(res, 503, json, JSON.stringify({ error: "registry_unavailable" }));
  }
}

async function serveTerminal(res, loadJson) {
  try {
    const [projects, catalogue] = await Promise.all([
      readRegistry("projects", loadJson),
      readRegistry("challenges", loadJson),
    ]);
    send(res, 200, text, formatTerminalPage(projects, catalogue.challenges), { vary: "User-Agent" });
  } catch {
    send(res, 503, text, "Project data is temporarily unavailable.\n", { vary: "User-Agent" });
  }
}

async function serveStatic(res, root, pathname) {
  let file = path.resolve(root, pathname.replace(/^\/+/, "") || "index.html");
  if (!inside(root, file)) {
    send(res, 403, text, "Forbidden\n");
    return;
  }
  try {
    const stat = await fs.stat(file);
    if (stat.isDirectory()) file = path.join(file, "index.html");
    await fs.access(file);
  } catch {
    if (path.extname(pathname)) {
      send(res, 404, text, "Not found\n");
      return;
    }
    file = path.join(root, "index.html");
  }

  try {
    const [realRoot, realFile] = await Promise.all([fs.realpath(root), fs.realpath(file)]);
    if (!inside(realRoot, realFile)) {
      send(res, 403, text, "Forbidden\n");
      return;
    }
    const body = await fs.readFile(realFile);
    const ext = path.extname(realFile);
    const immutable = pathname.startsWith("/assets/") && hasAssetFingerprint(realFile);
    send(res, 200, mime.get(ext) || "application/octet-stream", body, {
      "cache-control": immutable ? "public, max-age=31536000, immutable" : "no-cache",
      vary: "User-Agent",
    });
  } catch {
    send(res, 500, text, "Internal server error\n");
  }
}

export function createRequestHandler(root = defaultRoot, loadJson = readJson) {
  return async function handler(req, res) {
    if (req.method !== "GET" && req.method !== "HEAD") {
      send(res, 405, text, "Method not allowed\n", { allow: "GET, HEAD" });
      return;
    }
    const pathname = parsePath(req.url);
    if (pathname === undefined) {
      send(res, 400, text, "Bad request\n");
      return;
    }

    if (pathname === "/health") {
      await serveHealth(res, root, loadJson);
    } else if (pathname === "/api/v1/projects" || pathname === "/api/v1/challenges") {
      await serveRegistry(res, pathname, loadJson);
    } else if (pathname === "/terminal" || (pathname === "/" && String(req.headers["user-agent"] || "").toLowerCase().includes("curl"))) {
      await serveTerminal(res, loadJson);
    } else if (pathname === "/api" || pathname.startsWith("/api/")) {
      send(res, 404, json, JSON.stringify({ error: "not_found" }));
    } else {
      await serveStatic(res, root, pathname);
    }
  };
}

export function createServer(root = defaultRoot, loadJson = readJson) {
  const handler = createRequestHandler(root, loadJson);
  return http.createServer((req, res) => {
    void handler(req, res).catch(() => {
      if (!res.headersSent) send(res, 500, text, "Internal server error\n");
      else res.destroy();
    });
  });
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const server = createServer();
  server.listen(port, "0.0.0.0", () => console.log(`Toyota TPS listening on port ${port}`));
  process.on("SIGTERM", () => server.close(() => process.exit(0)));
  process.on("SIGINT", () => server.close(() => process.exit(0)));
}
