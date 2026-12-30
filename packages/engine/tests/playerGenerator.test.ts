import { describe, expect, it } from 'vitest'
import { createRng } from '../src/rng'
import { generatePlayer } from '../src/roster/playerGenerator'

describe("generatePlayer", () => {
    it("creates valid players", () => {
        const rng = createRng(123);
        for (let i = 0; i < 5000; i++) {
            const p = generatePlayer(rng, null);
            const inches = p.heightFeet * 12 + p.heightInches;
            expect(inches).toBeGreaterThanOrEqual(69);
            expect(inches).toBeLessThanOrEqual(87)
            expect(p.position).toBeDefined();
        }
    })
})