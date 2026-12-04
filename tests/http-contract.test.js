// @vitest-environment node
import { mkdir, mkdtemp, rm, writeFile } from "node:fs/promises";
import { request } from "node:http";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { createServer } from "../server.js";

let server, port, temporary;

beforeAll(async () => {
  temporary = await mkdtemp(join(tmpdir(), "tps-contract-"));
  await mkdir(join(temporary, "dist"));
  await writeFile(join(temporary, "dist", "index.html"), "<h1>shell</h1>");
  await writeFile(join(temporary, "secret.txt"), "not public");
  server = createServer(join(temporary, "dist"));
  await new Promise(resolve => server.listen(0, "127.0.0.1", resolve));
  port = server.address().port;
});
afterAll(async () => {
  await new Promise(resolve => server.close(resolve));
  await rm(temporary, { recursive: true, force: true });
});

// node:http sends the path as written, unlike fetch which normalises it first.
function send(path, method = "GET") {
  return new Promise((resolve, reject) => {
    request({ host: "127.0.0.1", port, path, method }, response => {
      let body = "";
      response.setEncoding("utf8");
      response.on("data", chunk => { body += chunk; });
      response.on("end", () => resolve({ status: response.statusCode, headers: response.headers, body }));
    }).on("error", reject).end();
  });
}

describe("HTTP contract", () => {
  it.each([
    ["/", "GET", 200],
    ["/api/v1/projects", "GET", 200],
    ["/api", "GET", 404],
    ["/missing.js", "GET", 404],
    ["/%ZZ", "GET", 400],
    ["/", "DELETE", 405],
    ["/", "PUT", 405],
    ["/", "PATCH", 405],
    ["/", "OPTIONS", 405],
  ])("keeps security headers on %s %s (%i)", async (path, method, status) => {
    const response = await send(path, method);
    expect(response.status).toBe(status);
    expect(response.headers["content-security-policy"]).toContain("default-src 'self'");
    expect(response.headers["x-content-type-options"]).toBe("nosniff");
    expect(response.headers["referrer-policy"]).toBe("no-referrer");
  });

  it.each([
    "/../secret.txt",
    "/%2e%2e/secret.txt",
    "/..%2fsecret.txt",
    "/%252e%252e%252fsecret.txt",
    "/assets/..%2f..%2fsecret.txt",
  ])("never discloses a file outside the build through %s", async path => {
    expect((await send(path)).body).not.toContain("not public");
  });

  it("ignores query strings when routing", async () => {
    expect(JSON.parse((await send("/health?probe=1")).body).status).toBe("ok");
    expect((await send("/?file=../secret.txt")).body).toBe("<h1>shell</h1>");
  });

  it.each(["/health", "/api/v1/challenges", "/terminal"])("answers HEAD %s without a body", async path => {
    const response = await send(path, "HEAD");
    expect(response.status).toBe(200);
    expect(response.body).toBe("");
  });

  it("stays healthy under concurrent requests", async () => {
    const responses = await Promise.all(Array.from({ length: 50 }, () => send("/health")));
    expect(responses.every(response => response.status === 200)).toBe(true);
  });
});
