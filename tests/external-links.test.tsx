import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import App from "../src/App";

afterEach(cleanup);

// Guard rail: every link that leaves the museum must use HTTPS.
it("only links outside the page over HTTPS", () => {
  render(<App />);
  const external = screen.getAllByRole("link")
    .map(link => link.getAttribute("href")!)
    .filter(href => !href.startsWith("#") && href !== "/");
  expect(external.length).toBeGreaterThan(5);
  for (const href of external) expect(href).toMatch(/^https:\/\//);
});
