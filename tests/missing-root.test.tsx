import { expect, it, vi } from "vitest";

it("reports a missing mounting element instead of silently starting", async () => {
  document.body.replaceChildren();
  vi.resetModules();
  await expect(import("../src/main")).rejects.toThrow("Missing #root");
});
