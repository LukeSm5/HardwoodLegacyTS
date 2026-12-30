import { describe, expect, it } from "vitest";
import { ARCHETYPES, type ArchetypeId } from "../src/constants/archetypes";
import { ALL_RATING_KEYS, POSITIONS, type RatingKey } from "../src/constants/player";
import {
    calculateArchetypeScore,
    determineArchetype,
    getArchetypeScores,
    getDevelopmentBonus,
    getRatingRanges,
    getValidArchetypes,
    isArchetypeTransition,
} from "../src/roster/archetypes";

const ids = Object.keys(ARCHETYPES) as ArchetypeId[];
const flat = Object.fromEntries(
    ALL_RATING_KEYS.map((k) => [k, 50]),
) as Record<RatingKey, number>;

describe("archetypes", () => {
    it("filters by position", () => {
        expect(getValidArchetypes("C")).not.toContain("facilitator");
        expect(getValidArchetypes("PG")).toContain("facilitator");
    });

    it("scores a flat 50 player as 50, so profile weights sum to 1", () => {
        for (const id of ids) {
            expect(calculateArchetypeScore(flat, id)).toBeCloseTo(50);
        }
    });

    it("picks and scores only valid archetypes", () => {
        for (const position of POSITIONS) {
            const valid = getValidArchetypes(position);
            expect(valid).toContain(determineArchetype(flat, position));
            expect(Object.keys(getArchetypeScores(flat, position))).toEqual(valid);
        }
    });

    it("gives a range for every rating", () => {
        for (const id of ids) {
            const ranges = getRatingRanges(id);
            for (const key of ALL_RATING_KEYS) {
                expect(ranges[key][0]).toBeLessThanOrEqual(ranges[key][1]);
            }
        }
        expect(getRatingRanges("sniper")["3pt"]).toEqual([60, 90]);
        expect(getRatingRanges("sniper").speed).toEqual([25, 65]);
    });

    it("handles bonuses and transitions", () => {
        expect(getDevelopmentBonus("sniper", "3pt")).toBe(1.4);
        expect(getDevelopmentBonus("sniper", "speed")).toBe(1);
        expect(isArchetypeTransition("sniper", "slasher")).toBe(true);
        expect(isArchetypeTransition("sniper", "sniper")).toBe(false);
    });
});