import assert from "node:assert/strict";
import { once } from "node:events";
import { test } from "node:test";
import { createServer } from "../server.js";

test("the production build serves a ready application and its generated assets", { timeout: 15000 }, async () => {
  const server = createServer();
  server.listen(0, "127.0.0.1");
  await once(server, "listening");
  const base = "http://127.0.0.1:" + server.address().port;
  try {
    const health = await fetch(base + "/health");
    assert.equal(health.status, 200);
    assert.equal((await health.json()).status, "ok");

    const page = await fetch(base + "/");
    assert.equal(page.status, 200);
    assert.match(page.headers.get("content-type"), /text\/html/);
    assert.match(page.headers.get("content-security-policy"), /frame-ancestors 'none'/);
    const html = await page.text();
    assert.match(html, /id="root"/);

    const fallback = html.match(/<noscript>([\s\S]*?)<\/noscript>/)?.[1];
    const textPage = fallback?.match(/<a href="([^"]+)"/)?.[1];
    assert.equal(textPage, "/terminal", "missing link to the text presentation");
    const presentation = await fetch(new URL(textPage, base));
    assert.equal(presentation.status, 200);
    assert.match(presentation.headers.get("content-type"), /^text\/plain/);
    assert.match(await presentation.text(), /Développez façon TPS/);

    const assets = [...html.matchAll(/(?:src|href)="(\/assets\/[^"]+)"/g)].map(match => match[1]);
    assert.ok(assets.some(asset => asset.endsWith(".js")), "missing generated JavaScript");
    assert.ok(assets.some(asset => asset.endsWith(".css")), "missing generated stylesheet");
    for (const asset of assets) {
      const response = await fetch(base + asset);
      assert.equal(response.status, 200);
      const type = response.headers.get("content-type");
      assert.match(type, asset.endsWith(".js") ? /javascript/ : /text\/css/);
      assert.ok((await response.arrayBuffer()).byteLength > 0);
    }

    const projects = await fetch(base + "/api/v1/projects");
    assert.equal(projects.status, 200);
    assert.deepEqual((await projects.json()).map(project => project.id), ["toyota-tps"]);

    const missing = await fetch(base + "/assets/missing-release.js");
    assert.equal(missing.status, 404);
    await missing.text();
  } finally {
    await new Promise((resolve, reject) => server.close(error => error ? reject(error) : resolve()));
  }
});
