import { describe, expect, it } from "vitest";
import { getTeamRatings, type OffensiveScheme } from "../src/roster/teamRatings";

describe("getTeamRatings", () => {
    it("returns the chosen modifiers", () => {
        const r = getTeamRatings([], "motion", "2-3", "balanced");
        expect(r.offensiveModifiers).toEqual({ dribbling: 1.2, passing: 1.2 });
        expect(r.defensiveModifiers.interiorDefense).toBe(1.2);
        expect(r.paceMultiplier).toBe(1);
    });

    it("throws on an unknown scheme", () => {
        expect(() =>
            getTeamRatings([], "nope" as OffensiveScheme, "2-3", "balanced"),
        ).toThrow();
    });
});