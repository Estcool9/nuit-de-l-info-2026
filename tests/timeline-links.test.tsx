import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import Timeline from "../src/Timeline";
import { exhibits } from "../src/lib/factory";

afterEach(cleanup);

it("shows a short link while screen readers still hear which entry it documents", () => {
  render(<Timeline />);
  for (const { title, source } of exhibits.filter(item => item.source)) {
    const link = screen.getByRole("link", { name: `Source officielle : ${title}` });
    expect(link.textContent).toBe("Source officielle");
    expect(link.getAttribute("href")).toBe(source);
  }
});
