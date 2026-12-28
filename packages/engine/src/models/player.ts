import type { PersonBase } from './base'
import type { RatingKey } from '../constants/player'

export interface Player extends PersonBase {
    teamId: string;
    ratings: Record<RatingKey, number>
    overall: number
}