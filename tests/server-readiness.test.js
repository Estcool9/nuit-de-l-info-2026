// @vitest-environment node
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { mkdtemp, mkdir, writeFile, rm, symlink } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { createServer } from "../server.js";

let temporary;
const cases = [
  { name: "a regular build", directory: "regular", healthStatus: 200, pageStatus: 200 },
  { name: "an index link within the build", directory: "internal", healthStatus: 200, pageStatus: 200 },
  { name: "a linked deployment root", directory: "linked-root", healthStatus: 200, pageStatus: 200 },
  { name: "an index link escaping the build", directory: "external", healthStatus: 503, pageStatus: 403 },
  { name: "a directory in place of the index", directory: "directory", healthStatus: 503, pageStatus: 500 },
  { name: "a broken index link", directory: "broken", healthStatus: 503, pageStatus: 500 },
];

beforeAll(async () => {
  temporary = await mkdtemp(join(tmpdir(), "tps-readiness-"));
  for (const directory of ["regular", "internal", "external", "directory", "broken"]) {
    await mkdir(join(temporary, directory));
  }
  await writeFile(join(temporary, "regular", "index.html"), "<h1>Public shell</h1>");
  await writeFile(join(temporary, "internal", "shell.html"), "<h1>Public shell</h1>");
  await writeFile(join(temporary, "private.html"), "private-diagnostic");
  await symlink("shell.html", join(temporary, "internal", "index.html"));
  await symlink("../private.html", join(temporary, "external", "index.html"));
  await symlink("missing.html", join(temporary, "broken", "index.html"));
  await mkdir(join(temporary, "directory", "index.html"));
  await symlink(join(temporary, "regular"), join(temporary, "linked-root"));
});

afterAll(async () => {
  if (temporary) await rm(temporary, { recursive: true, force: true });
});

describe("HTTP readiness agrees with the public build", () => {
  it.each(cases)("handles $name without disclosing private files", async ({ directory, healthStatus, pageStatus }) => {
    const server = createServer(join(temporary, directory), async file =>
      file === "projects/registry.json" ? [] : { challenges: [] });
    await new Promise(resolve => server.listen(0, "127.0.0.1", resolve));
    const address = "http://127.0.0.1:" + server.address().port;
    try {
      const health = await fetch(address + "/health");
      expect(health.status).toBe(healthStatus);
      expect(health.headers.get("cache-control")).toBe("no-store");
      expect((await health.json()).status).toBe(healthStatus === 200 ? "ok" : "unavailable");

      const head = await fetch(address + "/health", { method: "HEAD" });
      expect(head.status).toBe(healthStatus);
      expect(await head.text()).toBe("");

      const page = await fetch(address);
      expect(page.status).toBe(pageStatus);
      const body = await page.text();
      expect(body).not.toContain("private-diagnostic");
      if (pageStatus === 200) expect(body).toBe("<h1>Public shell</h1>");
    } finally {
      await new Promise((resolve, reject) => server.close(error => error ? reject(error) : resolve()));
    }
  });
});
