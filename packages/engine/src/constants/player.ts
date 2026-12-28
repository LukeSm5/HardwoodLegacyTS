export const MIN_HEIGHT_INCHES = 68;
export const MAX_HEIGHT_INCHES = 87;
export const MAX_RATING = 99;

export const ALL_RATING_KEYS = [
    "3pt", "midRange", "insideScoring", "block", "steal",
    "interiorDefense", "perimeterDefense", "shot_iq", "passing",
    "dribbling", "offensiveRebounding", "defensiveRebounding",
    "defensiveIq", "passIq", "drivingDunk", "standingDunk", "freeThrow", "speed",
    "strength", "vertical", "stamina"
] as const;

export type RatingKey = (typeof ALL_RATING_KEYS)[number]

export const YEAR_WEIGHTS = {
    "Freshman": 0.28,
    "Sophomore": 0.26,
    "Junior": 0.24,
    "Senior": 0.22
} as const;

export const POSITIONS = [
    "PG",
    "SG",
    "SF",
    "PF",
    "C"
] as const;

export type Position = (typeof POSITIONS)[number]

export const POSITIONS_NAMES = {
    "PG": "Point Guard",
    "SG": "Shooting Guard",
    "SF": "Small Forward",
    "PF": "Power Forward",
    "C": "Center"
} as const;

export const CLASS_YEARS = [
    "Freshman",
    "Sophomore",
    "Junior",
    "Senior"
] as const;

export type ClassYear = (typeof CLASS_YEARS)[number]

export const FIRST_NAMES = [
    "Paul",
    "John",
    "Mark",
    "Luke",
    "Lance",
    "Cameron",
    "Cayden",
    "Caydon",
    "Isaiah",
    "Michael",
    "Dwyane",
    "Emmanuel",
    "Braylon",
    "Ray",
    "Raymond",
    "Lamar",
    "Felix",
    "Jerry",
    "Larry",
    "Gary",
]

export const LAST_NAMES = [
    "Smith",
    "Mitchell",
    "Davis",
    "Daniels",
    "Sharp",
    "Jordan",
    "James",
    "Bryant",
    "Castle",
    "Wembanyama",
    "Howard",
    "Clark",
    "Boozer",
    "McCain",
    "Edgecombe",
    "Suggs",
    "Harris",
    "Johnson"
]

export const BLOCKED_NAMES: string[] = []

export const POSITION_HEIGHT_RANGES = {
    "PG": [68, 77],
    "SG": [72, 80],
    "SF": [75, 82],
    "PF": [78, 84],
    "C": [81, 87]
} as const;
