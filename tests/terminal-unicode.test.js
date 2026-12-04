import { Buffer } from "node:buffer";
import { expect, it } from "vitest";
import { formatTerminalPage } from "../server/terminal.js";

it("preserves a short prefix before wrapping a long Unicode word", () => {
  const word = "🌍".repeat(25);
  const output = formatTerminalPage([{ name: "Musée", summary: word, route: "/museum" }], [], 40);
  expect(output).toContain("Musée —\n");
  expect(output.split("🌍").length - 1).toBe(25);
  expect(output).not.toContain("�");
  expect(output).toContain("/museum");
  for (const line of output.split("\n")) {
    expect(Buffer.byteLength(line, "utf8")).toBeLessThanOrEqual(40);
  }
});
