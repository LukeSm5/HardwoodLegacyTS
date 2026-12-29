import type { Player } from '../models/player';

function generateId(): string {
    return crypto.randomUUID();
}

function generateName(): string {

}

function generateHeight(archetype: string): readonly [number, number] {

}

function generateRatings(archetype: string): Record<string, number> {

}

function generateWeight(heightFeet: number, heightInches: number): number {

}

function generateArchetype(): string {

}

function generatePosition(heightFeet: number, heightInches: number, archetype: string): string {
}

function generateYear(): string {

}

function calculateOverall(ratings: Record<string, number>): number {
}

export function generatePlayer(teamId: string | null): Player{
    const archetype = generateArchetype();
    const ratings = generateRatings(archetype);
    const height = generateHeight(archetype);
    const heightFeet = height[0];
    const heightInches = height[1];
    const year = generateYear();
    const position = generatePosition(heightFeet, heightInches, archetype);
    const name = generateName();
    const weight = generateWeight(heightFeet, heightInches);
    const playerId = generateId();
    const overall = calculateOverall(ratings);
    return { playerId, name, heightFeet, heightInches, weight, position, year, archetype, teamId, ratings, overall};
}
