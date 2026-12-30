import { describe, expect, it } from "vitest";
import { createRng } from "../src/rng";

describe("createRng", () => {
    it("repeats the sequence for the same seed", () => {
        const a = createRng(42);
        const b = createRng(42);
        for (let i = 0; i < 100; i++) expect(a.next()).toBe(b.next());
    });

    it("gives different sequences for different seeds", () => {
        expect(createRng(1).next()).not.toBe(createRng(2).next());
    });

    it("respects weights and skips zero weights", () => {
        const rng = createRng(1);
        let hits = 0;
        for (let i = 0; i < 10_000; i++) {
            const pick = rng.weighted(["a", "b", "never"], [3, 1, 0]);
            expect(pick).not.toBe("never");
            if (pick === "a") hits++;
        }
        expect(hits / 10_000).toBeCloseTo(0.75, 1);
    });

    it("keeps triangular and uniform results in range", () => {
        const rng = createRng(7);
        for (let i = 0; i < 1_000; i++) {
            const t = rng.triangular(4, 30, 15);
            expect(t).toBeGreaterThanOrEqual(4);
            expect(t).toBeLessThanOrEqual(30);
            const u = rng.uniform(2, 5);
            expect(u).toBeGreaterThanOrEqual(2);
            expect(u).toBeLessThan(5);
        }
    });

    it("includes both ends in randInt", () => {
        const rng = createRng(3);
        const seen = new Set<number>();
        for (let i = 0; i < 1_000; i++) seen.add(rng.randInt(1, 3));
        expect([...seen].sort()).toEqual([1, 2, 3]);
    });

    it("throws on bad input", () => {
        const rng = createRng(1);
        expect(() => rng.choice([])).toThrow();
        expect(() => rng.weighted(["a"], [0])).toThrow();
        expect(() => rng.weighted(["a"], [1, 2])).toThrow();
    });
});