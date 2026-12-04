// @vitest-environment node
import { readFile } from "node:fs/promises";
import { expect, it } from "vitest";

it("keeps the metadata used by search results and shared links", async () => {
  const html = await readFile(new URL("../index.html", import.meta.url), "utf8");
  expect(html).toContain('<html lang="fr">');
  expect(html).toMatch(/<title>[^<]+<\/title>/);
  for (const name of ['name="description"', 'property="og:title"', 'property="og:description"', 'name="viewport"']) {
    expect(html).toMatch(new RegExp(`<meta ${name} content="[^"]+"`));
  }
});
