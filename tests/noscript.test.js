// @vitest-environment node
import { readFile } from "node:fs/promises";
import { expect, it } from "vitest";

it("explains the blank page to visitors without JavaScript", async () => {
  const html = await readFile(new URL("../index.html", import.meta.url), "utf8");
  expect(html).toMatch(/<noscript>.*JavaScript.*rechargez.*<\/noscript>/s);
});
