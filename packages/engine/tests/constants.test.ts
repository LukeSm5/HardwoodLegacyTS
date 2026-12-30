import { describe, expect, it } from "vitest";
import teams from "../src/data/teams.json";
import {
    CONFERENCE_PRESTIGE_MAPPINGS,
    getPrestigeTier,
} from "../src/constants/team";
import {
    ASSIST_PROBABILITY_BY_SHOT,
    BLOCK_PROBABILITY_BY_SHOT,
    SHOT_SKILLS,
    TWO_POINT_SHOTS,
} from "../src/constants/play";

describe("play constants", () => {
    it("covers every shot type in each shot table", () => {
        for (const shot of [...Object.keys(TWO_POINT_SHOTS), "3pt"]) {
            expect(ASSIST_PROBABILITY_BY_SHOT).toHaveProperty(shot);
            expect(BLOCK_PROBABILITY_BY_SHOT).toHaveProperty(shot);
            expect(SHOT_SKILLS).toHaveProperty(shot);
        }
    });
});

describe("team data", () => {
    it("has unique team names", () => {
        const names = teams.map((t) => t.name);
        expect(new Set(names).size).toBe(names.length);
    });

    it("maps every conference to a prestige tier", () => {
        for (const team of teams) {
            expect(CONFERENCE_PRESTIGE_MAPPINGS).toHaveProperty([team.conference]);
        }
    });

    it("returns a range or throws", () => {
        expect(getPrestigeTier("Heartland Conference")).toBeDefined();
        expect(() => getPrestigeTier("Nope")).toThrow();
    });
});