import { ARCHETYPES, DEFAULT_RATING_RANGE } from '../constants/archetypes';
import type { Archetype, ArchetypeId } from '../constants/archetypes';
import { ALL_RATING_KEYS } from '../constants/player';
import type { Position, RatingKey } from '../constants/player';

export function getValidArchetypes(position: Position): ArchetypeId[] {
    const ids = Object.keys(ARCHETYPES) as ArchetypeId[];
    return ids.filter((id) => {
        const a: Archetype = ARCHETYPES[id];
        return a.validPositions.includes(position);
    });
}

export function calculateArchetypeScore(playerRatings: Record<RatingKey, number>, archetype: ArchetypeId): number {
    let score = 0.0;
    const a: Archetype = ARCHETYPES[archetype];
    for (const [stat, weight] of Object.entries(a.profileWeights) as [RatingKey, number][]) {
        score += (playerRatings[stat]) * weight;
    }
    return score;
}

export function determineArchetype(playerRatings: Record<RatingKey, number>, position: Position): ArchetypeId {
    let bestScore = -1;
    let best: ArchetypeId | undefined;
    const validArchetypes = getValidArchetypes(position);
    for (const a of validArchetypes) {
        const s = calculateArchetypeScore(playerRatings, a);
        if (s > bestScore) {
            bestScore = s;
            best = a;
        }
    }
    if (!best) throw new Error('No valid archetype');
    return best;
    
}

export function getDevelopmentBonus(archetype: ArchetypeId, stat: RatingKey): number {
    const a: Archetype = ARCHETYPES[archetype];
    return a.developmentWeights[stat] ?? 1.0;
}

export function getArchetypeScores(playerRatings: Record<RatingKey, number>, position: Position): Partial<Record<ArchetypeId, number>> {
    const scores: Partial<Record<ArchetypeId, number>> = {};
    const archetypeList = getValidArchetypes(position);
    for (const archetype of archetypeList) {
        scores[archetype] = calculateArchetypeScore(playerRatings, archetype);
    }
    return scores;
}

export function isArchetypeTransition(oldArchetype: ArchetypeId, newArchetype: ArchetypeId): boolean {
    return oldArchetype !== newArchetype;
}

export function getRatingRanges(archetype: ArchetypeId): Record<RatingKey, readonly [number, number]> {
    const a: Archetype = ARCHETYPES[archetype];
    const ranges = {} as Record<RatingKey, readonly [number, number]>;
    for (const stat of ALL_RATING_KEYS) {
        ranges[stat] = a.ratingOverrides[stat] ?? DEFAULT_RATING_RANGE;
    }
    return ranges;
}