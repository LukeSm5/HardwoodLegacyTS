import type { Player } from '../models/player';
import type { Rng } from '../rng';
import { FIRST_NAMES, LAST_NAMES, type ClassYear, type Position, type RatingKey, ALL_RATING_KEYS, YEAR_WEIGHTS, POSITION_HEIGHT_RANGES } from '../constants/player'
import type { ArchetypeId, Archetype } from '../constants/archetypes';
import { ARCHETYPES } from '../constants/archetypes';
import { getRatingRanges } from './archetypes';

function generateId(rng: Rng): string {
    return Array.from({length: 4}, () =>
        rng.randInt(0, 0xffffffff).toString(16).padStart(8, '0')
    ).join('-');
}

function generateName(rng: Rng): string {
    const firstName = rng.choice(FIRST_NAMES);
    const lastName = rng.choice(LAST_NAMES);
    return `${firstName} ${lastName}`;
}

function generateHeight(rng: Rng, archetype: ArchetypeId): readonly [number, number] {
    const caps = ARCHETYPES[archetype].heightCaps;
    const totalInches = Math.round(rng.triangular(caps.low, caps.high, caps.mode))
    return [Math.floor(totalInches / 12), totalInches % 12];
}

function generateRatings(rng: Rng, archetype: ArchetypeId): Record<RatingKey, number> {
    const ratingRanges = getRatingRanges(archetype);
    const ratings: Record<RatingKey, number> = {} as Record<RatingKey, number>;
    for (const key of ALL_RATING_KEYS) {
        const [low, high] = ratingRanges[key];
        ratings[key] = rng.randInt(low, high);
    }
    return ratings;
}

function generateWeight(rng: Rng,heightFeet: number, heightInches: number): number {
    const baseWeight = (heightFeet * 12 + heightInches - 60) * 5 + 150;
    const variance = rng.randInt(-25, 25);
    return baseWeight + variance;
}

function generateArchetype(rng: Rng): ArchetypeId {
    const archetypes = Object.keys(ARCHETYPES) as ArchetypeId[];
    return rng.choice(archetypes)
}

function generatePosition(rng: Rng, heightFeet: number, heightInches: number, archetype: ArchetypeId): Position {
    const a: Archetype = ARCHETYPES[archetype];
    const totalInches = heightFeet * 12 + heightInches;
    const eligible = a.validPositions.filter((pos) => {
        const [low, high] = POSITION_HEIGHT_RANGES[pos];
        return totalInches >= low && totalInches <= high;
    })
    if (eligible.length === 0) {
        const distance = (pos: Position) => {
            const [low, high] = POSITION_HEIGHT_RANGES[pos];
            return Math.abs(totalInches - (low + high) / 2)
        };
        return a.validPositions.reduce((best, pos) =>
            distance(pos) < distance(best) ? pos : best
        )
    }
    return rng.choice(eligible);
}

function generateYear(rng: Rng): ClassYear {
    const years = Object.keys(YEAR_WEIGHTS) as ClassYear[];
    const weights = years.map(y => YEAR_WEIGHTS[y]);
    return rng.weighted(years, weights);
}

function calculateOverall(ratings: Record<RatingKey, number>): number {
    const values = Object.values(ratings);
    const sum = values.reduce((a, b) => a + b, 0);
    return Math.round(sum / values.length);
}

export function generatePlayer(rng: Rng, teamId: string | null = null): Player{
    const archetype = generateArchetype(rng);
    const ratings = generateRatings(rng, archetype);
    const height = generateHeight(rng, archetype);
    const heightFeet = height[0];
    const heightInches = height[1];
    const year = generateYear(rng);
    const position = generatePosition(rng, heightFeet, heightInches, archetype);
    const name = generateName(rng);
    const weight = generateWeight(rng, heightFeet, heightInches);
    const id = generateId(rng);
    const overall = calculateOverall(ratings);
    return { id, name, heightFeet, heightInches, weight, position, year, archetype, teamId, ratings, overall};
}