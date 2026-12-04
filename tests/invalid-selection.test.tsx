import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import App from "../src/App";

afterEach(cleanup);

it("preserves the current exhibit and passport when an invalid selection is supplied", () => {
  render(<App />);
  const select = screen.getByRole("combobox") as HTMLSelectElement;
  const initial = select.value;
  fireEvent.click(screen.getAllByRole("checkbox")[0]);
  fireEvent.change(select, { target: { value: "nonexistent-exhibit" } });
  expect(select.value).toBe(initial);
  expect((screen.getAllByRole("checkbox")[0] as HTMLInputElement).checked).toBe(true);
  expect(screen.getByRole("status").textContent).toContain("2 contrôle");
});
