import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import Timeline from "../src/Timeline";
import { exhibits } from "../src/lib/factory";

afterEach(cleanup);

it("announces how many entries the filter shows", () => {
  render(<Timeline />);
  const fiction = exhibits.filter(item => item.source === null).length;
  const expected = [["Tout", exhibits.length], ["Documentés", exhibits.length - fiction], ["Imaginés", fiction]] as const;
  for (const [name, count] of expected) {
    fireEvent.click(screen.getByRole("button", { name }));
    expect(screen.getByText(`${count} entrée(s) affichée(s) sur ${exhibits.length}.`)).toBeTruthy();
    expect(screen.getAllByRole("listitem")).toHaveLength(count);
  }
});
