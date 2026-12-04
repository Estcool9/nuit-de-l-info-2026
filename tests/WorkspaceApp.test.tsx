import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it } from "vitest";
import App from "../src/App";

afterEach(cleanup);

describe("Toyota factory", () => {
  it("supports publication, revocation and reset using the keyboard", async () => {
    const user = userEvent.setup();
    render(<App />);
    const source = screen.getByRole("checkbox", { name: /Source ou statut fictif vérifié/ });
    const accuracy = screen.getByRole("checkbox", { name: /Date et nature de l'événement vérifiées/ });
    const clarity = screen.getByRole("checkbox", { name: /Explication accessible au public/ });
    const publish = screen.getByRole("button", { name: "Publier la fiche (simulation)" }) as HTMLButtonElement;

    expect(publish.disabled).toBe(true);
    for (let step = 0; step < 20 && document.activeElement !== source; step += 1) {
      await user.tab();
    }
    for (const control of [source, accuracy, clarity]) {
      expect(document.activeElement).toBe(control);
      await user.keyboard(" ");
      await user.tab();
    }
    expect(document.activeElement).toBe(publish);
    expect(publish.disabled).toBe(false);
    await user.keyboard("{Enter}");
    expect(screen.getByRole("status").textContent).toContain("Fiche publiée");

    expect(document.activeElement).toBe(publish);
    expect(publish.getAttribute("aria-disabled")).toBe("true");
    await user.keyboard("{Enter}");
    expect(screen.getByText(/1 \/ 5 fiches publiées/)).toBeTruthy();

    await user.tab({ shift: true });
    expect(document.activeElement).toBe(clarity);
    await user.keyboard(" ");
    expect(publish.disabled).toBe(true);
    expect(screen.getByText(/0 \/ 5 fiches publiées/)).toBeTruthy();

    await user.tab();
    expect(document.activeElement).toBe(screen.getByRole("button", { name: "Réinitialiser" }));
    await user.keyboard("{Enter}");
    expect(screen.getByRole("status").textContent).toContain("3 contrôle");
    expect(screen.getAllByRole("checkbox").every(control => !(control as HTMLInputElement).checked)).toBe(true);
  });

  it("stops publication until all checks pass and revokes a changed passport", () => {
    render(<App />);
    expect(screen.getByRole("heading", { name: "Le futur mérite une mémoire.", level: 1 })).toBeTruthy();
    const publish = screen.getByRole("button", { name: "Publier la fiche (simulation)" }) as HTMLButtonElement;
    expect(publish.disabled).toBe(true);
    const checks = screen.getAllByRole("checkbox");
    checks.forEach(check => fireEvent.click(check));
    expect(publish.disabled).toBe(false);
    fireEvent.click(publish);
    expect(screen.getByRole("status").textContent).toContain("Fiche publiée");
    expect(screen.getByText(/1 \/ 5 fiches publiées/)).toBeTruthy();
    fireEvent.click(checks[0]);
    expect(publish.disabled).toBe(true);
    expect(screen.getByText(/0 \/ 5 fiches publiées/)).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Réinitialiser" }));
    expect(screen.getByRole("status").textContent).toContain("3 contrôle");
  });

  it("preserves each passport independently and identifies fiction", () => {
    render(<App />);
    fireEvent.click(screen.getAllByRole("checkbox")[0]);
    fireEvent.change(screen.getByRole("combobox"), { target: { value: "future" } });
    expect(screen.getByText(/Scénario fictif/)).toBeTruthy();
    expect(screen.getByText(/Ce scénario n'est pas une prédiction/)).toBeTruthy();
    expect(screen.getByRole("status").textContent).toContain("3 contrôle");
    expect(screen.queryByRole("link", { name: "Consulter la source officielle" })).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: /Une nouvelle particule au CERN/ }));
    expect(screen.getByRole("status").textContent).toContain("2 contrôle");
    expect(screen.queryByText(/Ce scénario n'est pas une prédiction/)).toBeNull();
    expect(screen.getByRole("link", { name: "Consulter la source officielle" }).getAttribute("href")).toContain("cern");
    fireEvent.change(screen.getByRole("combobox"), { target: { value: "webb" } });
    expect(screen.getByRole("link", { name: "Consulter la source officielle" }).getAttribute("href")).toContain("nasa.gov");
  });

  it("keeps published cards visible when switching exhibits", () => {
    render(<App />);
    screen.getAllByRole("checkbox").forEach(check => fireEvent.click(check));
    fireEvent.click(screen.getByRole("button", { name: "Publier la fiche (simulation)" }));
    fireEvent.click(screen.getByRole("button", { name: /Une bibliothèque scientifique ouverte/ }));
    expect(screen.getByRole("status").textContent).toContain("3 contrôle");
    expect(screen.getByText(/1 \/ 5 fiches publiées/)).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: /Une nouvelle particule au CERN/ }));
    expect(screen.getByRole("status").textContent).toContain("Fiche publiée");
  });
});
