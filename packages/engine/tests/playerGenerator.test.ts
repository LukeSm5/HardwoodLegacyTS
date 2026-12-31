import { describe, expect, it } from "vitest";
import { createRng } from "../src/rng";
import { generatePlayer } from "../src/roster/playerGenerator";
import { getRatingRanges } from "../src/roster/archetypes";
import { ARCHETYPES, type Archetype, type ArchetypeId } from "../src/constants/archetypes";
import { ALL_RATING_KEYS } from "../src/constants/player";

describe("generatePlayer", () => {
    it("creates valid players", () => {
        const rng = createRng(1);
        for (let i = 0; i < 1_000; i++) {
            const p = generatePlayer(rng);
            const id = p.archetype as ArchetypeId;
            const a: Archetype = ARCHETYPES[id];
            const inches = p.heightFeet * 12 + p.heightInches;

            expect(inches).toBeGreaterThanOrEqual(69);
            expect(inches).toBeLessThanOrEqual(87);
            expect(a.validPositions).toContain(p.position);

            const ranges = getRatingRanges(id);
            let sum = 0;
            for (const key of ALL_RATING_KEYS) {
                expect(p.ratings[key]).toBeGreaterThanOrEqual(ranges[key][0]);
                expect(p.ratings[key]).toBeLessThanOrEqual(ranges[key][1]);
                sum += p.ratings[key];
            }
            expect(p.overall).toBe(Math.round(sum / ALL_RATING_KEYS.length));
        }
    });

    it("is repeatable with the same seed", () => {
        expect(generatePlayer(createRng(9))).toEqual(generatePlayer(createRng(9)));
    });

    it("uses the team id it is given", () => {
        expect(generatePlayer(createRng(2), "team-1").teamId).toBe("team-1");
        expect(generatePlayer(createRng(2)).teamId).toBeNull();
    });
});