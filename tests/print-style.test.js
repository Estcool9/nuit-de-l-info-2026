// @vitest-environment node
import { readFile } from "node:fs/promises";
import { expect, it } from "vitest";

it("prints on white without the interactive controls", async () => {
  const css = await readFile(new URL("../src/styles.css", import.meta.url), "utf8");
  const print = css.slice(css.indexOf("@media print"));
  expect(print).toContain("background: #fff");
  expect(print).toMatch(/button[^{]*\{ display: none; \}/);
});
