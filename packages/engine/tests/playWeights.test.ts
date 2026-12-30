import { describe, expect, it } from "vitest";
import { createRng } from "../src/rng";
import { generatePlayer } from "../src/roster/playerGenerator";
import { ALL_RATING_KEYS, type RatingKey } from "../src/constants/player";
import type { Player } from "../src/models/player";
import * as w from "../src/game/playWeights";

// a 7'3" player with every rating set to the same value
function makePlayer(rating: number): Player {
    const ratings = Object.fromEntries(
        ALL_RATING_KEYS.map((k) => [k, rating]),
    ) as Record<RatingKey, number>;
    return { ...generatePlayer(createRng(1)), heightFeet: 7, heightInches: 3, ratings };
}

const best = makePlayer(99);
const worst = makePlayer(0);
const shots = ["3pt", "midRange", "layup", "dunk"] as const;

describe("weights", () => {
    it("converts height", () => {
        expect(w.heightToInches(6, 5)).toBe(77);
    });

    it("gives a maxed player the full weight", () => {
        expect(w.calculateReboundWeight(best, "offensive")).toBeCloseTo(1);
        expect(w.calculateReboundWeight(best, "defensive")).toBeCloseTo(1);
        expect(w.calculateAssisterWeight(best)).toBeCloseTo(1);
        expect(w.calculateStealerWeight(best)).toBeCloseTo(1);
        expect(w.calculateBlockerWeight(best)).toBeCloseTo(1);
        for (const shot of shots) {
            expect(w.calculateScorerWeight(best, shot)).toBeCloseTo(1);
        }
    });

    it("makes poor ball handlers more turnover prone", () => {
        expect(w.calculateTurnoverWeight(best)).toBeCloseTo(0);
        expect(w.calculateTurnoverWeight(worst)).toBeCloseTo(1);
    });
});

describe("probabilities and rolls", () => {
    it("calculates make chances", () => {
        expect(w.evaluateThreePointMakeProbability(best)).toBeCloseTo(0.5);
        expect(w.evaluateTwoPointMakeProbability(best, "layup")).toBeCloseTo(1);
        expect(w.evaluateTwoPointMakeProbability(best, "midRange")).toBeCloseTo(1 / 1.5);
        expect(w.evaluateTwoPointMakeProbability(best, "dunk")).toBeCloseTo(1);
        expect(() => w.evaluateTwoPointMakeProbability(best, "3pt")).toThrow();
    });

    it("never misses a sure shot or makes an impossible one", () => {
        const rng = createRng(4);
        for (let i = 0; i < 100; i++) {
            expect(w.rollShotOutcome(rng, 1, 0)).toBe(true);
            expect(w.rollShotOutcome(rng, 0, 0)).toBe(false);
        }
    });

    it("rolls assists and blocks near their table rates", () => {
        const rng = createRng(5);
        let assists = 0;
        let blocks = 0;
        for (let i = 0; i < 20_000; i++) {
            if (w.rollAssistOutcome(rng, "3pt")) assists++;
            if (w.rollBlockOutcome(rng, "layup")) blocks++;
        }
        expect(assists / 20_000).toBeCloseTo(0.8, 1);
        expect(blocks / 20_000).toBeCloseTo(0.1, 1);
    });

    it("returns one result per free throw", () => {
        const rng = createRng(6);
        expect(w.rollFreeThrowOutcome(rng, best, 3)).toEqual([true, true, true]);
        expect(w.rollFreeThrowOutcome(rng, worst, 2)).toEqual([false, false]);
    });
});