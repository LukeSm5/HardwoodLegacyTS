import type { PersonBase } from './base'

export interface Player extends PersonBase {
    teamId: string;
    ratings: Record<string, number>
    overall: number
}