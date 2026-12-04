// @vitest-environment node
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { mkdtemp, mkdir, writeFile, rm, symlink } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { request } from "node:http";
import { createServer } from "../server.js";

let server, root, base, temporary;
const assetCases = [
  { file: "app-AbCd1234.js", immutable: true },
  { file: "chunk-AbCd-123.js", immutable: true },
  { file: "widget.part-AbCd_123.CSS", immutable: true },
  { file: "plain.js", immutable: false },
  { file: "app-AbCd1234", immutable: false },
  { file: "app-short.js", immutable: false },
  { file: "app-AbCd1234.j-s", immutable: false },
  { file: "app-AbCd1234..js", immutable: false },
  { file: "-".repeat(220) + "!.js", immutable: false },
];
async function start(instance) {
  await new Promise(resolve => instance.listen(0, "127.0.0.1", resolve));
  return "http://127.0.0.1:" + instance.address().port;
}
async function close(instance) {
  await new Promise((resolve, reject) => instance.close(error => error ? reject(error) : resolve()));
}
beforeAll(async () => {
  temporary = await mkdtemp(join(tmpdir(), "tps-test-"));
  root = join(temporary, "dist");
  await mkdir(join(root, "assets"), { recursive: true });
  await mkdir(join(root, "nested"));
  await writeFile(join(root, "index.html"), "<h1>Toyota TPS</h1>");
  await writeFile(join(root, "nested", "index.html"), "<h1>Nested</h1>");
  for (const { file } of assetCases) {
    await writeFile(join(root, "assets", file), "export {};");
  }
  await writeFile(join(root, "unknown.bin"), "binary");
  await writeFile(join(temporary, "outside.txt"), "not public");
  await symlink(join(temporary, "outside.txt"), join(root, "outside-link.txt"));
  server = createServer(root);
  base = await start(server);
});
afterAll(async () => {
  if (server) await close(server);
  if (temporary) await rm(temporary, { recursive: true, force: true });
});

describe("production HTTP factory", () => {
  it("serves the HTML shell, route fallback and security headers", async () => {
    for (const route of ["/", "/atelier"]) {
      const response = await fetch(base + route);
      expect(response.status).toBe(200);
      expect(response.headers.get("x-content-type-options")).toBe("nosniff");
      expect(response.headers.get("content-security-policy")).toContain("frame-ancestors 'none'");
      expect(response.headers.get("x-frame-options")).toBe("DENY");
      expect(response.headers.get("cache-control")).toBe("no-cache");
      expect(await response.text()).toContain("Toyota TPS");
    }
    expect(await (await fetch(base + "/nested")).text()).toContain("Nested");
  });

  it("only caches fingerprinted assets immutably", async () => {
    for (const { file, immutable } of assetCases) {
      const asset = await fetch(base + "/assets/" + file);
      expect(asset.status).toBe(200);
      expect(asset.headers.get("cache-control")).toBe(
        immutable ? "public, max-age=31536000, immutable" : "no-cache",
      );
      await asset.text();
    }
    const binary = await fetch(base + "/unknown.bin");
    expect(binary.headers.get("content-type")).toBe("application/octet-stream");
    await binary.text();
    const missing = await fetch(base + "/absent.js");
    expect(missing.status).toBe(404);
    await missing.text();
  });

  it("reports health and only the Toyota project, including HEAD support", async () => {
    expect((await (await fetch(base + "/health")).json()).status).toBe("ok");
    expect((await (await fetch(base + "/api/v1/projects")).json()).map(item => item.id)).toEqual(["toyota-tps"]);
    expect((await (await fetch(base + "/api/v1/challenges")).json()).challenges).toHaveLength(1);
    const head = await fetch(base + "/", { method: "HEAD" });
    expect(head.status).toBe(200);
    expect(await head.text()).toBe("");
  });

  it("rejects unknown API endpoints and write methods", async () => {
    const unknown = await fetch(base + "/api/v1/unknown");
    expect(unknown.status).toBe(404);
    expect(await unknown.json()).toEqual({ error: "not_found" });
    const response = await fetch(base + "/health", { method: "POST" });
    expect(response.status).toBe(405);
    expect(response.headers.get("allow")).toBe("GET, HEAD");
    await response.text();
  });

  it("rejects malformed, null-byte, backslash and escaping paths", async () => {
    for (const route of ["/%ZZ", "/%00", "/%5C"]) {
      const response = await fetch(base + route);
      expect(response.status).toBe(400);
      await response.text();
    }
    for (const route of ["/..%2foutside.txt", "/outside-link.txt"]) {
      const response = await fetch(base + route);
      expect(response.status).toBe(403);
      expect(await response.text()).not.toContain("not public");
    }
    const status = await new Promise((resolve, reject) => {
      const req = request(base, { path: "//example.com" }, res => { res.resume(); resolve(res.statusCode); });
      req.on("error", reject);
      req.end();
    });
    expect(status).toBe(400);
  });

  it("provides an explicitly varied plain text terminal view", async () => {
    for (const response of [await fetch(base + "/terminal"), await fetch(base, { headers: { "user-agent": "curl/8" } })]) {
      expect(response.headers.get("content-type")).toContain("text/plain");
      expect(response.headers.get("vary")).toContain("User-Agent");
      expect(await response.text()).toContain("TOYOTA TPS — USINE LOGICIELLE");
    }
  });

  it("does not disclose internal registry errors or absent builds", async () => {
    const broken = createServer(join(temporary, "absent"), async () => { throw new Error("private-path"); });
    const address = await start(broken);
    try {
      const health = await fetch(address + "/health");
      expect(health.status).toBe(503);
      expect(await health.json()).toEqual({
        status: "unavailable",
        app: "Nuit de l'Info 2026",
        version: "0.1.0",
      });
      const api = await fetch(address + "/api/v1/projects");
      expect(api.status).toBe(503);
      expect(await api.json()).toEqual({ error: "registry_unavailable" });
      const terminal = await fetch(address + "/terminal");
      expect(terminal.status).toBe(503);
      expect(await terminal.text()).not.toContain("private-path");
      const html = await fetch(address);
      expect(html.status).toBe(500);
      expect(await html.text()).toBe("Internal server error\n");
    } finally { await close(broken); }
  });

  it("rejects a missing build even when the registry is healthy", async () => {
    const broken = createServer(join(temporary, "absent"));
    const address = await start(broken);
    try {
      const response = await fetch(address + "/health");
      expect(response.status).toBe(503);
      expect((await response.json()).status).toBe("unavailable");
    } finally { await close(broken); }
  });

  describe.each(["projects", "challenges"])("%s registry contract", kind => {
    const healthy = { projects: [], challenges: { challenges: [] } };
    const record = kind === "projects"
      ? { name: "Musée", summary: "Visite", route: "/" }
      : { title: "Archives", partner: "Musée", summary: "Visite" };
    const registryWith = entries => kind === "projects" ? entries : { challenges: entries };

    it.each([
      ["an empty registry", healthy[kind]],
      ["a registry with only display fields", registryWith([record])],
    ])("accepts %s without changing the response shape", async (_name, expected) => {
      const instance = createServer(root, async file => {
        const requested = file === "projects/registry.json" ? "projects" : "challenges";
        return requested === kind ? expected : healthy[requested];
      });
      const address = await start(instance);
      try {
        const api = await fetch(address + "/api/v1/" + kind);
        expect(api.status).toBe(200);
        expect(await api.json()).toEqual(expected);
        const health = await fetch(address + "/health");
        expect(health.status).toBe(200);
        expect((await health.json()).status).toBe("ok");
      } finally { await close(instance); }
    });

    it.each([
      ["unavailable file", () => { throw new Error("ENOENT: private-diagnostic"); }],
      ["malformed JSON", () => JSON.parse('{"private-diagnostic":')],
      ["null data", () => null],
      ["missing data", () => undefined],
      ["wrong container", () => ({ diagnostic: "private-diagnostic" })],
      ["non-array entries", () => ({ challenges: { diagnostic: "private-diagnostic" } })],
      ["null entry after a valid record", () => registryWith([record, null])],
      ...Object.keys(record).map(field => [
        "non-text " + field, () => registryWith([{ ...record, [field]: 42 }]),
      ]),
    ])("fails closed for %s without disclosing diagnostics", async (_name, invalid) => {
      const instance = createServer(root, async file => {
        const requested = file === "projects/registry.json" ? "projects" : "challenges";
        return requested === kind ? invalid() : healthy[requested];
      });
      const address = await start(instance);
      try {
        const api = await fetch(address + "/api/v1/" + kind);
        expect(api.status).toBe(503);
        expect(await api.json()).toEqual({ error: "registry_unavailable" });

        const health = await fetch(address + "/health");
        expect(health.status).toBe(503);
        expect(await health.json()).toEqual({
          status: "unavailable", app: "Nuit de l'Info 2026", version: "0.1.0",
        });

        const terminal = await fetch(address + "/terminal");
        expect(terminal.status).toBe(503);
        expect(await terminal.text()).toBe("Project data is temporarily unavailable.\n");

        const other = kind === "projects" ? "challenges" : "projects";
        const unaffected = await fetch(address + "/api/v1/" + other);
        expect(unaffected.status).toBe(200);
        expect(await unaffected.json()).toEqual(healthy[other]);
      } finally { await close(instance); }
    });
  });
});
