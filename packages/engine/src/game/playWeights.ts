import type { Player } from "../models/player"
import { MIN_HEIGHT_INCHES, MAX_HEIGHT_INCHES, MAX_RATING } from "../constants/player"
import type { RatingKey } from "../constants/player"
import type { Rng } from "../rng";
import { ASSIST_PROBABILITY_BY_SHOT, ASSIST_WEIGHTS, BLOCK_PROBABILITY_BY_SHOT, BLOCK_VARIANCE, BLOCK_WEIGHTS, REBOUND_WEIGHTS, SHOOTING_VARIANCE, SHOT_SKILLS, STEAL_WEIGHTS, TURNOVER_WEIGHTS } from "../constants/play";

export type ReboundType = keyof typeof REBOUND_WEIGHTS;
export type ShotType = keyof typeof ASSIST_PROBABILITY_BY_SHOT;

export function calculateReboundWeight(player: Player, reboundType: ReboundType): number {
    const heightInches = heightToInches(player.heightFeet, player.heightInches);
    const normalizedHeight = normalizeHeight(heightInches)
    const heightWeight = normalizedHeight * REBOUND_WEIGHTS[reboundType]["heightFactor"]
    const skillRating = player.ratings[`${reboundType}Rebounding`] / MAX_RATING
    const skillWeight = REBOUND_WEIGHTS[reboundType]["skillFactor"] * skillRating
    return skillWeight + heightWeight
}

export function calculateScorerWeight(player: Player, shotType: ShotType): number {
    let total = 0;
    for (const [skill, weight] of Object.entries(SHOT_SKILLS[shotType]) as [RatingKey, number][]) {
        total += (player.ratings[skill] / MAX_RATING) * weight;
    }
    return total;
}

export function calculateAssisterWeight(player: Player): number {
    const passingRating = player.ratings["passing"] / MAX_RATING
    const passIqRating = player.ratings["passIq"] / MAX_RATING
    return passingRating * ASSIST_WEIGHTS["passing"] + passIqRating * ASSIST_WEIGHTS["passIq"]
}

export function calculateTurnoverWeight(player: Player): number {
    const dribblingRating = player.ratings["dribbling"] / MAX_RATING
    const passingRating = player.ratings["passing"] / MAX_RATING
    const passIqRating = player.ratings["passIq"] / MAX_RATING
    return ( 1 - dribblingRating )* TURNOVER_WEIGHTS["dribbling"] + (1 - passingRating ) * TURNOVER_WEIGHTS["passing"] + ( 1 - passIqRating ) * TURNOVER_WEIGHTS["passIq"]
}

export function calculateStealerWeight(player: Player): number {
    const stealRating = player.ratings["steal"] / MAX_RATING;
    const perimeterDefenseRating = player.ratings["perimeterDefense"] / MAX_RATING;
    const speedRating = player.ratings["speed"] / MAX_RATING;
    return stealRating * STEAL_WEIGHTS["steal"] + perimeterDefenseRating * STEAL_WEIGHTS["perimeterDefense"] + speedRating * STEAL_WEIGHTS["speed"]
}

export function calculateBlockerWeight(player: Player): number {
    const heightInches = heightToInches(player.heightFeet, player.heightInches);
    const playerHeightFactor = normalizeHeight(heightInches)
    const blockRating = player.ratings["block"] / MAX_RATING
    const interiorDefenseRating = player.ratings["interiorDefense"] / MAX_RATING
    return blockRating * BLOCK_WEIGHTS["block"] + interiorDefenseRating * BLOCK_WEIGHTS["interiorDefense"] + playerHeightFactor * BLOCK_WEIGHTS["height"]
}

export function calculateFoulerWeight(player: Player, foulSide: string): number {
    return 1.0;
}

export function heightToInches(heightFeet: number, heightInches: number): number {
    return heightFeet * 12 + heightInches;
}

function normalizeHeight(heightInches: number): number {
    const clamped = Math.max(MIN_HEIGHT_INCHES, Math.min(heightInches, MAX_HEIGHT_INCHES))
    return (clamped - MIN_HEIGHT_INCHES) / (MAX_HEIGHT_INCHES - MIN_HEIGHT_INCHES);
}

export function evaluateThreePointMakeProbability(player: Player): number {
    return player.ratings["3pt"] / (MAX_RATING * 2)
}

export function evaluateTwoPointMakeProbability(player: Player, shotType: ShotType): number {
    if (shotType == "layup") {
        return player.ratings["insideScoring"] / MAX_RATING
    } else if (shotType == "midRange") {
        return player.ratings["midRange"] / (MAX_RATING * 1.5)
    } else if (shotType == "dunk") {
        return (player.ratings["drivingDunk"] + player.ratings["standingDunk"]) / (MAX_RATING * 2)
    } else {
        throw new Error("Invalid Shot Attempt")
    }
}

export function rollShotOutcome(rng: Rng, baseProbability: number, variance: number = SHOOTING_VARIANCE): boolean {
    const low = Math.max(0.0, baseProbability - variance)
    const high = Math.min(1.0, baseProbability + variance)
    const actualProbability = rng.uniform(low, high)
    return rng.next() < actualProbability
}

export function rollAssistOutcome(rng:Rng, shotType: ShotType): boolean {
    if (!(shotType in ASSIST_PROBABILITY_BY_SHOT)) {
        throw new Error("Invalid Shot Type")
    }
    const assistProbability = ASSIST_PROBABILITY_BY_SHOT[shotType]
    const low = Math.max(0.0, assistProbability - SHOOTING_VARIANCE)
    const high = Math.min(1.0, assistProbability + SHOOTING_VARIANCE)
    const actualProbability = rng.uniform(low, high)
    return rng.next() < actualProbability
}

export function rollBlockOutcome(rng: Rng, shotType: ShotType): boolean {
    if (!(shotType in BLOCK_PROBABILITY_BY_SHOT)) {
        throw new Error("Invalid Shot Type")
    }
    const blockProbability = BLOCK_PROBABILITY_BY_SHOT[shotType]
    const low = Math.max(0.0, blockProbability - BLOCK_VARIANCE)
    const high = Math.min(1.0, blockProbability + BLOCK_VARIANCE)
    const actualProbability = rng.uniform(low, high)
    return rng.next() < actualProbability
}

export function rollFreeThrowOutcome(rng: Rng, player: Player, freeThrows: number): boolean[] {
    const values: boolean[] = [];
    for (let i = 0; i < freeThrows; i++) {
        values.push(rng.next() < player.ratings["freeThrow"] / MAX_RATING)
    }
    return values;
}