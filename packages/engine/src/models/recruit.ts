import type { PersonBase } from './base'

export interface Recruit extends PersonBase {
    rating: string;
    highSchool: string;
    ratings: Record<string, string>;
}