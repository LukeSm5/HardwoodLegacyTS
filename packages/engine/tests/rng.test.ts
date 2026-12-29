import { describe, expect, it } from 'vitest'
import { createRng } from '../src/rng'

describe("createRng", () => {
    it("repeats the sequence for same seed", () => {
        const rng1 = createRng(123);
        const rng2 = createRng(123);
        for (let i = 0; i < 100; i++) {
            expect(rng1.next()).toBe(rng2.next());
        }
    });

    it("respects weights", () => {
        const rng = createRng(123);
        let hits = 0;
        for (let i = 0; i < 10000; i++) {
            if (rng.weighted(["a", "b"], [3, 1]) === "a") { 
                hits++;
            }
        }
        expect(hits / 10000).toBeCloseTo(0.75, 1);
    });
    it("keeps triangular results in range", () => {
        const rng = createRng(123);
        for (let i = 0; i < 10000; i++) {
            const x = rng.triangular(4, 30, 15)
            expect(x).toBeGreaterThanOrEqual(4)
            expect(x).toBeLessThanOrEqual(30)
        }
    })
    it("returns integers that include both ends", () => {
        const rng = createRng(123);
        const seen = new Set<number>();
        for (let i = 0; i < 1000; i++) {
            seen.add(rng.randInt(1, 3));
        }
        expect([...seen].sort()).toEqual([1, 2, 3]);
    })
})