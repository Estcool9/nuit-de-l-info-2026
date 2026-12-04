import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import App from "../src/App";
import { collectionText } from "../src/CollectionExport";
import { exhibits, stations, type Passport, type Passports } from "../src/lib/factory";

afterEach(cleanup);

const validated: Passport = { published: true, checked: stations.map(station => station.id) };

describe("collection export", () => {
  it("includes only published and fully checked exhibits, in museum order", () => {
    const passports: Passports = {
      future: validated,
      higgs: validated,
      webb: { ...validated, published: false },
      ligo: { published: true, checked: [] },
    };
    const text = collectionText(passports);
    expect(text).toContain(exhibits[0].title);
    expect(text).toContain(exhibits[0].source);
    expect(text).toContain(exhibits[0].question);
    expect(text).toContain(exhibits[4].title);
    expect(text).toContain("Fiction imaginée en 2046");
    expect(text).toContain("publication simulée");
    expect(text.indexOf(exhibits[0].title)).toBeLessThan(text.indexOf(exhibits[4].title));
    expect(text).not.toContain(exhibits[1].title);
    expect(text).not.toContain(exhibits[3].title);
  });

  it("offers a local text download only while a valid publication exists", () => {
    render(<App />);
    const downloadName = "Télécharger mon carnet (.txt)";
    expect(screen.queryByRole("link", { name: downloadName })).toBeNull();

    const checks = screen.getAllByRole("checkbox");
    checks.forEach(check => fireEvent.click(check));
    fireEvent.click(screen.getByRole("button", { name: "Publier la fiche (simulation)" }));
    const download = screen.getByRole("link", { name: downloadName });
    expect(download.getAttribute("download")).toBe("andon-2046-carnet.txt");
    const uri = download.getAttribute("href")!;
    expect(uri.startsWith("data:text/plain;charset=utf-8,")).toBe(true);
    expect(decodeURIComponent(uri.split(",")[1])).toBe(collectionText({ higgs: validated }));

    fireEvent.click(checks[0]);
    expect(screen.queryByRole("link", { name: downloadName })).toBeNull();
  });
});
