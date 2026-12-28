export const BONUS_THRESHOLD = 7;
export const DOUBLE_BONUS_THRESHOLD = 10;
export const SHOOTING_VARIANCE = 0.1;
export const SHOOTER_SELECTION_EXPONENT = 2;
export const BLOCK_VARIANCE = 0.02;

export const POSSESSION_OUTCOMES = {
    "2pt": 47,
    "3pt": 25,
    "foul": 15,
    "turnover": 13
} as const;

export type PossessionOutcome = keyof typeof POSSESSION_OUTCOMES;

export const SHOT_VALUES = {
    "2pt": 2,
    "3pt": 3,
} as const;

export const ASSIST_PROBABILITY_BY_SHOT = {
    "3pt": 0.80,
    "midRange": 0.35,
    "layup": 0.45,
    "dunk": 0.60
} as const;

export const REBOUNDING_CHANCE = {
    "offensive": 0.31,
    "defensive": 0.69
} as const;

export const STEAL_WEIGHTS = {
    "steal": 0.50,
    "speed": 0.30,
    "perimeterDefense": 0.20
} as const;

export const TURNOVER_WEIGHTS = {
    "dribbling": 0.40,
    "passing": 0.30,
    "passIq": 0.30
} as const;

export const TWO_POINT_SHOTS = {
    "layup": 50,
    "midRange": 30,
    "dunk": 20
} as const;

export const TIME_RANGES_BY_OUTCOME = {
    "turnover": [2, 30, 10],
    "2pt": [4, 30, 18],
    "3pt": [4, 30, 20],
    "foul": [4, 25, 12],
} as const;

export const DEFENSIVE_FOUL_TYPES = {
    "reachIn": 40,
    "block": 20,
    "shooting": 30,
    "offBall": 8,
    "technical": 2,
} as const;

export const OFFENSIVE_FOUL_TYPES = {
    "charge": 50,
    "illegalScreen": 30,
    "overTheBack": 6,
    "looseBallFoul": 14,
} as const;

export const ASSIST_WEIGHTS = {
    "passing": 0.60,
    "passIq": 0.40
} as const;

export const BLOCK_WEIGHTS = {
    "height": 0.50,
    "block": 0.40,
    "interiorDefense": 0.10
} as const;

export const REBOUND_WEIGHTS = {
    "offensive": {
        "heightFactor": 0.60,
        "skillFactor": 0.40
    },
    "defensive": {
        "heightFactor": 0.40,
        "skillFactor": 0.60
    }
} as const;

export const SHOT_SKILLS = {
    "3pt": {"3pt": 1.00},
    "midRange": {"midRange": 1.00},
    "layup": {"insideScoring": 1.00},
    "dunk": {
        "drivingDunk": 0.5,
        "standingDunk": 0.5, 
    },
    "freeThrow": {"freeThrow": 1.00}
} as const;

export const TURNOVER_TYPES = {
    "steal": 50,
    "offensiveFoul": 12,
    "traveling": 2,
    "doubleDribble": 1,
    "badPass": 22,
    "outOfBounds": 12,
    "threeSecond": 1
} as const;

export const FOULED_SHOT_TYPES = {
    "2pt": 0.92,
    "3pt": 0.08
} as const;

export const BLOCK_PROBABILITY_BY_SHOT = {
    "3pt": 0.01,
    "midRange": 0.05,
    "layup": 0.10,
    "dunk": 0.05
} as const;