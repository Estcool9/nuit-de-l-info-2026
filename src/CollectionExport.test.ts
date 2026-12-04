import { describe, expect, it } from "vitest";
import { collectionText, fichesValidees } from "./CollectionExport";
import { exhibits, stations, updatePassport, type Passports } from "./lib/factory";

const completed = stations.reduce<Passports>(
  (state, station) => updatePassport(state, "higgs", { type: "toggle", station: station.id }),
  {},
);
const published = updatePassport(completed, "higgs", { type: "publish" });

describe("carnet de transmission", () => {
  it("ne retient que les fiches publiées dont les contrôles sont validés", () => {
    expect(fichesValidees({})).toEqual([]);
    expect(fichesValidees(completed)).toEqual([]);
    expect(fichesValidees(published).map((exhibit) => exhibit.id)).toEqual(["higgs"]);
    expect(collectionText(published)).toContain("Une nouvelle particule au CERN");
  });

  it("garde l'ordre des fiches du carnet non modifiable", () => {
    expect(Object.isFrozen(exhibits)).toBe(true);
  });
});
