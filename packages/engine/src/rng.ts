export interface Rng {
    next(): number;
    weighted<T>(items: readonly T[], weights: readonly number[]): T;
    triangular(low: number, high: number, mode: number): number;
    choice<T>(items: readonly T[]): T;
    randInt(low: number, high: number): number;
    uniform(low: number, high: number): number;
}

export function createRng(seed: number): Rng {
    let state = seed >>> 0;

    function next(): number {
        state = (state + 0x6d2b79f5) >>> 0;
        let t = state;
        t = Math.imul(t ^ (t >>> 15), t | 1);
        t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    }

    function weighted<T>(items: readonly T[], weights: readonly number[]): T {
        if (items. length === 0 || items.length !== weights.length) {
            throw new Error("Items and weights must match and not be empty");
        }
        let total = 0;
        for (const w of weights) {
            if (!Number.isFinite(w) || w < 0) {
                throw new Error(`Invalid Weight: ${w}`);
            }
            total += w;
        }
        if (total <= 0) {
            throw new Error("Total weight must be positive");
        }
        let roll = next() * total;
        let last = 0;
        for (let i = 0; i < items.length; i++) {
            const w = weights[i]!;
            if (w === 0) {
                continue;
            }
            last = i;
            roll -= w;
            if (roll < 0) {
                break;
            }
        }
        return items[last] as T;
    }

    function triangular(low: number, high: number, mode: number): number {
        if (mode < low || mode > high) {
            throw new Error("Mode must be between low and high");
        }
        const u = next();
        const split = (mode - low) / (high - low);
        return u < split ? low + Math.sqrt(u * (high - low) * (mode - low)) : high - Math.sqrt((1 - u) * (high - low) * (high - mode));
    }

    function choice<T>(items: readonly T[]): T {
        if (items.length === 0) {
            throw new Error("Items list must be nonempty");
        }
        return items[Math.floor(next() * items.length)] as T;
    }

    function randInt(low: number, high: number): number {
        return low + Math.floor(next() * (high - low + 1));
    }

    function uniform(low: number, high: number): number {
        return low + next() * (high - low)
    }
    return { next, weighted, triangular, choice, randInt, uniform };
}