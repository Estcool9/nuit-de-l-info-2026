import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { formatTerminalPage } from "./server/terminal.js";
import { healthPayload } from "./server/health.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const defaultRoot = path.resolve(__dirname, "dist");
const port = Number(process.env.PORT || 3000);

const mime = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
  ".json": "application/json; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
};

async function readJson(relativePath) {
  const file = path.join(__dirname, relativePath);
  const content = await fs.promises.readFile(file, "utf8");
  return JSON.parse(content);
}

function send(res, status, contentType, body, extraHeaders = {}) {
  res.writeHead(status, {
    "content-type": contentType,
    "x-content-type-options": "nosniff",
    "referrer-policy": "strict-origin-when-cross-origin",
    "cache-control": "no-store",
    ...extraHeaders,
  });
  res.end(body);
}

export function createRequestHandler(root = defaultRoot) {
  return async function handler(req, res) {
  if (req.method !== "GET" && req.method !== "HEAD") {
    send(res, 405, "text/plain; charset=utf-8", "Method not allowed\n", { allow: "GET, HEAD" });
    return;
  }
  const url = new URL(req.url || "/", "http://localhost");
  const userAgent = String(req.headers["user-agent"] || "").toLowerCase();

  if (url.pathname === "/health") {
    send(res, 200, "application/json; charset=utf-8", JSON.stringify(healthPayload()));
    return;
  }

  if (url.pathname === "/api/v1/projects" || url.pathname === "/api/v1/challenges") {
    try {
      const file = url.pathname.endsWith("/projects")
        ? "projects/registry.json"
        : "projects/nuit-de-l-info/challenges/catalog.json";
      const data = await readJson(file);
      send(res, 200, "application/json; charset=utf-8", JSON.stringify(data));
    } catch {
      send(res, 500, "application/json; charset=utf-8", JSON.stringify({ error: "registry_unavailable" }));
    }
    return;
  }

  if (url.pathname === "/terminal" || (url.pathname === "/" && userAgent.includes("curl"))) {
    try {
      const [projects, catalogue] = await Promise.all([
        readJson("projects/registry.json"),
        readJson("projects/nuit-de-l-info/challenges/catalog.json"),
      ]);
      const items = Array.isArray(projects) ? projects : projects.projects;
      const body = formatTerminalPage(items, catalogue.challenges);
      send(res, 200, "text/plain; charset=utf-8", body);
    } catch {
      send(res, 503, "text/plain; charset=utf-8", "Project data is temporarily unavailable.\n");
    }
    return;
  }

  let pathname;
  try {
    pathname = decodeURIComponent(url.pathname);
  } catch {
    send(res, 400, "text/plain; charset=utf-8", "Bad request\n");
    return;
  }

  const relativePath = pathname.replace(/^\/+/, "");
  const target = path.resolve(root, relativePath || "index.html");
  if (target !== root && !target.startsWith(root + path.sep)) {
    send(res, 403, "text/plain; charset=utf-8", "Forbidden\n");
    return;
  }

  if (pathname.startsWith("/api/")) {
    send(res, 404, "application/json; charset=utf-8", JSON.stringify({ error: "not_found" }));
    return;
  }

  let file = target;
  try {
    const stat = await fs.promises.stat(file);
    if (stat.isDirectory()) file = path.join(file, "index.html");
    await fs.promises.access(file, fs.constants.R_OK);
  } catch {
    if (path.extname(pathname)) {
      send(res, 404, "text/plain; charset=utf-8", "Not found\n");
      return;
    }
    file = path.join(root, "index.html");
  }

  try {
    const body = await fs.promises.readFile(file);
    const ext = path.extname(file);
    res.writeHead(200, {
      "content-type": mime[ext] || "application/octet-stream",
      "cache-control": pathname.startsWith("/assets/") && ext !== ".html" ? "public, max-age=31536000, immutable" : "no-cache",
      "x-content-type-options": "nosniff",
      "referrer-policy": "strict-origin-when-cross-origin",
    });
    res.end(body);
  } catch {
    send(res, 500, "text/plain; charset=utf-8", "Internal server error\n");
  }
  };
}

export function createServer(root = defaultRoot) {
  const handler = createRequestHandler(root);
  return http.createServer((req, res) => {
    void handler(req, res).catch(() => {
      if (!res.headersSent) send(res, 500, "text/plain; charset=utf-8", "Internal server error\n");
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
