import type { RatingKey } from "./player"

export type PrestigeTier = "power" | "midMajor" | "lowMajor";

export const PACE_STYLES = {
    "fastBreak": 1.2,
    "balanced": 1.0,
    "halfCourt": 0.8
} as const;

export const OFFENSIVE_SCHEMES = {
    "5Out": {
        "3pt": 1.2,
        "insideScoring": 0.8
    },
    "motion": {
        "dribbling": 1.2,
        "passing": 1.2
    },
    "pickAndRoll": {
        "insideScoring": 1.2,
        "passing": 1.2
    },
    "triangle": {
        "speed": 0.8,
        "passing": 1.2,
        "passIq": 1.2
    }
} as const satisfies Record<string, Partial<Record<RatingKey, number>>>;

export const DEFENSIVE_SCHEMES = {
    "2-3": {
        "interiorDefense": 1.2,
        "defensiveIq": 1.2, 
        "perimeterDefense": 0.8
    },
    "3-2": {
        "perimeterDefense": 1.2,
        "defensiveIq": 1.2,
        "interiorDefense": 0.8
    },
    "1-3-1": {
        "steal": 1.2,
        "defensiveIq": 1.2,
        "interiorDefense": 0.8,
    },
    "fullCourtPress": {
        "steal": 1.3,
        "speed": 1.2
    },
    "trap": {
        "steal": 1.4,
        "perimeterDefense": 1.2
    },
    "manToMan": {
        "perimeterDefense": 1.2,
        "interiorDefense": 1.2
    }
} as const satisfies Record<string, Partial<Record<RatingKey, number>>>;

export const MIN_ROSTER_SIZE = 10;
export const MAX_ROSTER_SIZE = 15;
export const PRESTIGE_RANGE = [1, 100] as const;

export const CONFERENCE_PRESTIGE_RANGES = {
    "power": [70, 100],
    "midMajor": [35, 70],
    "lowMajor": [1, 35],
} as const satisfies Record<PrestigeTier, readonly [number, number]>;

export const CONFERENCE_PRESTIGE_MAPPINGS = {
    "Atlantic Crown Conference": "power",
    "Heartland Conference": "power",
    "Frontier Athletic Conference": "power",
    "Southeastern Legacy Conference": "power",
    "Big East Legacy Conference": "power",
    "Metro Athletic Conference": "midMajor",
    "Mid-American Legacy Conference": "midMajor",
    "Sunbelt Coastal Conference": "midMajor",
    "Conference USA Frontier": "midMajor",
    "Ohio Valley Frontier": "midMajor",
    "Big South Frontier": "midMajor",
    "Southern Heritage Conference": "midMajor",
    "Southland Frontier": "midMajor",
    "Western Frontier Conference": "midMajor",
    "Atlantic Sun Coastal": "lowMajor",
    "MEAC Coastal Frontier": "lowMajor",
    "SWAC Frontier": "lowMajor",
    "Ivy Legacy Conference": "lowMajor",
    "Northeast Frontier Conference": "lowMajor",
    "Patriot Legacy Conference": "lowMajor",
    "America East Frontier": "lowMajor",
    "Pacific Summit Conference": "lowMajor",
    "Colonial Heritage Conference": "lowMajor",
    "Missouri Heartland Conference": "lowMajor",
    "Mountain Peaks Conference": "lowMajor",
    "Summit Peak Conference": "lowMajor",
    "Horizon League Legacy": "lowMajor",
    "American Frontier Conference": "lowMajor",
    
} as const satisfies Record<string, PrestigeTier>

export function getPrestigeTier(conference: string): readonly[number, number] {
    const mappings: Record<string, PrestigeTier> = CONFERENCE_PRESTIGE_MAPPINGS;
    const tier = mappings[conference];
    if (tier === undefined) {
        throw new Error(`No prestige tier for ${conference} `)
    }
    return CONFERENCE_PRESTIGE_RANGES[tier];
}