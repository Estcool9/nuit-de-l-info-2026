import { Buffer } from "node:buffer";
import { describe, expect, it } from "vitest";
import { formatTerminalPage } from "../server/terminal.js";

describe("terminal page limits", () => {
  const widest = page => Math.max(...page.split("\n").map(line => Buffer.byteLength(line, "utf8")));
  const many = Array.from({ length: 25 }, (_, index) => ({ title: `Défi-${index}.`, partner: "P", summary: "S" }));

  it("clamps the requested width between 40 and 80 columns", () => {
    const long = [{ name: "x".repeat(200), summary: "y", route: "/" }];
    expect(widest(formatTerminalPage(long, [], 1))).toBe(40);
    expect(widest(formatTerminalPage(long, [], 500))).toBe(80);
  });

  it("lists at most twenty challenges and tolerates a missing registry", () => {
    const page = formatTerminalPage(undefined, many);
    expect(page).toContain("Défi-19.");
    expect(page).not.toContain("Défi-20.");
    expect(page.endsWith("\n")).toBe(true);
  });
});
