import { cleanup, render, screen } from "@testing-library/react";
import { act } from "react";
import { afterEach, expect, it, vi } from "vitest";
import ErrorBoundary from "../src/ErrorBoundary";

afterEach(cleanup);

function Broken(): never {
  throw new Error("boom");
}

it("replaces a blank page with a message when rendering fails", () => {
  const silence = vi.spyOn(console, "error").mockImplementation(() => {});
  render(<ErrorBoundary><Broken /></ErrorBoundary>);
  expect(screen.getByRole("alert").textContent).toContain("Rechargez la page");
  expect(screen.getByRole("link", { name: "Recharger le musée" }).getAttribute("href")).toBe("/");
  silence.mockRestore();
});

it("mounts the museum into #root", async () => {
  document.body.innerHTML = '<div id="root"></div>';
  await act(async () => { await import("../src/main"); });
  expect(screen.getByRole("heading", { level: 1 }).textContent).toContain("Le futur");
});
