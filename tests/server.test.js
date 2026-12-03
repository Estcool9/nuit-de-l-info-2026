// @vitest-environment node
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { mkdtemp, mkdir, writeFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { createServer } from "../server.js";

let server, root, base;
beforeAll(async () => {
  root = await mkdtemp(join(tmpdir(), "tps-test-"));
  await mkdir(join(root, "assets"));
  await writeFile(join(root, "index.html"), "<h1>Toyota TPS</h1>");
  await writeFile(join(root, "assets", "app.js"), "export {};");
  server = createServer(root);
  await new Promise(resolve => server.listen(0, "127.0.0.1", resolve));
  base = "http://127.0.0.1:" + server.address().port;
});
afterAll(async () => {
  if (server) await new Promise((resolve, reject) => server.close(error => error ? reject(error) : resolve()));
  if (root) await rm(root, { recursive: true, force: true });
});

describe("production HTTP factory", () => {
  it("serves the HTML shell and a route fallback", async () => {
    for (const route of ["/", "/atelier"]) {
      const response = await fetch(base + route);
      expect(response.status).toBe(200);
      expect(response.headers.get("x-content-type-options")).toBe("nosniff");
      expect(await response.text()).toContain("Toyota TPS");
    }
  });
  it("serves a cacheable asset but not a missing file", async () => {
    const asset = await fetch(base + "/assets/app.js");
    expect(asset.status).toBe(200);
    expect(asset.headers.get("cache-control")).toContain("immutable");
    await asset.text();
    const missing = await fetch(base + "/absent.js");
    expect(missing.status).toBe(404);
    await missing.text();
  });
  it("reports health and only the Toyota project", async () => {
    expect((await (await fetch(base + "/health")).json()).status).toBe("ok");
    expect((await (await fetch(base + "/api/v1/projects")).json()).map(item => item.id)).toEqual(["toyota-tps"]);
    expect((await (await fetch(base + "/api/v1/challenges")).json()).challenges).toHaveLength(1);
  });
  it("rejects unknown API endpoints and write methods", async () => {
    expect((await fetch(base + "/api/v1/unknown")).status).toBe(404);
    const response = await fetch(base + "/health", { method: "POST" });
    expect(response.status).toBe(405);
    expect(response.headers.get("allow")).toBe("GET, HEAD");
    await response.text();
  });
  it("rejects invalid URL encoding and encoded path traversal", async () => {
    expect((await fetch(base + "/%ZZ")).status).toBe(400);
    expect((await fetch(base + "/..%2foutside.txt")).status).toBe(403);
  });
  it("provides a plain text terminal view", async () => {
    const response = await fetch(base + "/terminal");
    expect(response.headers.get("content-type")).toContain("text/plain");
    expect(await response.text()).toContain("TOYOTA TPS FACTORY");
  });
});
