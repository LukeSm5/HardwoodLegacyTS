import type { Position, RatingKey } from "./player";

export interface Archetype {
    name: string;
    description: string;
    validPositions: readonly Position[];
    profileWeights: Partial<Record<RatingKey, number>>;
    developmentWeights: Partial<Record<RatingKey, number>>;
    heightCaps: { low: number; high: number; mode: number };
    ratingOverrides: Partial<Record<RatingKey, readonly [number, number]>>;
}

export const DEFAULT_RATING_RANGE = [25, 65] as const;

export const ARCHETYPES={
    "facilitator": {
        "name": "Facilitator",
        "description":"Pass first player that sets up teammates for scoring opportunities",
        "validPositions": ["PG", "SG"],
        "profileWeights": {
            "passing": 0.4,
            "passIq": 0.3,
            "dribbling": 0.15,
            "speed": 0.05,
            "shotIq": 0.05,
            "defensiveIq": 0.05
        },
        "developmentWeights": {
            "passing": 1.4,
            "dribbling": 1.2,
            "passIq": 1.2,
            "3pt": 0.8,
            "midRange": 0.8,
            "insideScoring": 0.8
        },
        "heightCaps": {
            "low": 69,
            "high": 80,
            "mode": 75
        },
        "ratingOverrides": {
            "passing": [40, 80],
            "dribbling": [40, 80],
            "passIq": [35, 75]         
        }
    },
    "sniper": {
        "name": "Sniper",
        "description":"Elite shooter",
        "validPositions": ["PG", "SG", "SF"],
        "profileWeights": {
            "3pt": 0.4,
            "midRange": 0.3,
            "shotIq": 0.2,
            "freeThrow": 0.1
        },
        "developmentWeights": {
            "3pt": 1.4,
            "midRange": 1.2,
            "freeThrow": 1.2,
            "insideScoring": 0.8,
            "dribbling": 0.8
        },
        "heightCaps": {
            "low": 69,
            "high": 82,
            "mode": 76
        },
        "ratingOverrides": {    
            "3pt": [60, 90],
            "midRange": [50, 85],
            "freeThrow": [50, 85]     
        }
    },
    "slasher": {
        "name": "Slasher",
        "description":"Aggressive finisher around the rim",
        "validPositions": ["PG", "SG", "SF", "PF", "C"],
        "profileWeights": {
            "insideScoring": 0.35,
            "drivingDunk": 0.30,
            "speed": 0.20,
            "strength": 0.15,
        },
        "developmentWeights": {
            "insideScoring": 1.4,
            "drivingDunk": 1.2,
            "3pt": 0.8,
            "midRange": 0.8
        },
        "heightCaps": {
            "low": 69,
            "high": 84,
            "mode": 77
        },
        "ratingOverrides": {
            "insideScoring": [50, 90],
            "drivingDunk": [45, 85],   
        }
    },
    "lockdown_defender": {
        "name": "Lockdown Defender",
        "description": "Defensive specialist that can guard multiple positions",
        "validPositions": ["PG", "SG", "SF", "PF", "C"],
        "profileWeights": {
            "perimeterDefense": 0.30,
            "interiorDefense": 0.25,
            "defensiveIq": 0.20,
            "steal": 0.15,
            "block": 0.10,
        },
        "developmentWeights": {
            "steal": 1.3,
            "block": 1.3,
            "perimeterDefense": 1.3,
            "interiorDefense": 1.3,
            "3pt": 0.8,
            "midRange": 0.8,
            "insideScoring": 0.9
        },
        "heightCaps": {
            "low": 69,
            "high": 87,
            "mode": 77
        },
        "ratingOverrides": {   
            "steal": [50, 90],
            "perimeterDefense": [50, 90],
            "block": [45, 85]       
        }
    },
    "3_and_d": {
        "name": "3 And D",
        "description":"Player that can shoot from outside and play solid defense",
        "validPositions": ["PG", "SG", "SF"],
        "profileWeights": {
            "3pt": 0.35,
            "perimeterDefense": 0.35,
            "steal": 0.20,
            "shotIq": 0.10,
        },
        "developmentWeights": {
            "3pt": 1.3,
            "steal": 1.3,
            "perimeterDefense": 1.3,
            "passing": 0.8,
            "dribbling": 0.8
        },
        "heightCaps": {
            "low": 69,
            "high": 82,
            "mode": 77
        },
        "ratingOverrides": {
            "3pt": [45, 85],
            "steal": [45, 85],
            "perimeterDefense": [45, 85]    
        }
    },
    "rebounder": {
        "name": "Rebounder",
        "description":"Player that excels at grabbing rebounds and controlling the boards",
        "validPositions": ["PF", "C"],
        "profileWeights": {
            "defensiveRebounding": 0.40,
            "offensiveRebounding": 0.35,
            "strength": 0.15,
            "vertical": 0.10,
        },
        "developmentWeights": {
            "offensiveRebounding": 1.4,
            "defensiveRebounding": 1.4,
            "3pt": 0.8,
            "midRange": 0.8
        },
        "heightCaps": {
            "low": 77,
            "high": 87,
            "mode": 82
        },
        "ratingOverrides": {      
            "offensiveRebounding": [50, 90],
            "defensiveRebounding": [50, 90]    
        }
    },
    "rim_protector": {
        "name": "Rim Protector",
        "description": "Player that excels at blocking shots and protecting the rim",
        "validPositions": ["PF", "C"],
        "profileWeights": {
            "block": 0.40,
            "interiorDefense": 0.30,
            "defensiveIq": 0.20,
            "vertical": 0.10,
        },
        "developmentWeights": {
            "block": 1.4,
            "interiorDefense": 1.4,
            "3pt": 0.8,
            "midRange": 0.8
        },
        "heightCaps": {
            "low": 80,
            "high": 87,
            "mode": 84
        },
        "ratingOverrides": { 
            "block": [50, 90],
            "interiorDefense": [50, 90]        
        }
    },
    "all_around": {
        "name": "All Around",
        "description":"Well-rounded player that contributes in multiple areas",
        "validPositions": ["PG", "SG", "SF", "PF", "C"],
        "profileWeights": { 
            "3pt": 0.10,
            "midRange": 0.10,
            "insideScoring": 0.10,
            "passing": 0.10,
            "dribbling": 0.10,
            "defensiveRebounding": 0.10,
            "offensiveRebounding": 0.10,
            "perimeterDefense": 0.10,
            "steal": 0.10,
            "shotIq": 0.10,
        },
        "developmentWeights": {
            "3pt": 1.0,
            "midRange": 1.0,
            "insideScoring": 1.0,
            "block": 1.0,
            "steal": 1.0,
            "interiorDefense": 1.0,
            "perimeterDefense": 1.0,
            "shotIq": 1.0,
            "passing": 1.0,
            "dribbling": 1.0,
            "offensiveRebounding": 1.0,
            "defensiveRebounding": 1.0,
            "defensiveIq": 1.0,
            "passIq": 1.0,
            "drivingDunk": 1.0,
            "standingDunk": 1.0,
            "freeThrow": 1.0
        },
        "heightCaps": {
            "low": 69,
            "high": 87,
            "mode": 78
        },
        "ratingOverrides": {          
        }
    },
    "post_scorer": {
        "name": "Post Scorer",
        "description":"Player that excels at scoring in the post and around the basket",
        "validPositions": ["SF", "PF", "C"],
        "profileWeights": {
            "insideScoring": 0.35,
            "standingDunk": 0.25,
            "strength": 0.25,
            "offensiveRebounding": 0.15,
        },
        "developmentWeights": {
            "insideScoring": 1.4,
            "standingDunk": 1.4,
            "3pt": 0.8,
            "dribbling": 0.8
        },
        "heightCaps": {
            "low": 75,
            "high": 87,
            "mode": 81
        },
        "ratingOverrides": {      
            "insideScoring": [45, 85],
            "standingDunk": [45, 85]
        }
    },
    "stretch_big": {
        "name": "Stretch Big",
        "description":"Big man that can shoot from outside and stretch the floor",
        "validPositions": ["PF", "C"],
        "profileWeights": {
            "3pt": 0.40,
            "midRange": 0.30,
            "freeThrow": 0.20,
            "shotIq": 0.10,
        },
        "developmentWeights": {
            "3pt": 1.3,
            "midRange": 1.3,
            "freeThrow": 1.3,
            "insideScoring": 0.8,
            "offensiveRebounding": 0.8
        },
        "heightCaps": {
            "low": 77,
            "high": 87,
            "mode": 81
        },
        "ratingOverrides": {
            "3pt": [40, 80],
            "midRange": [35, 75],
            "freeThrow": [35, 75]          
        }
    },
    "shot_creator": {
    "name": "Shot Creator",
        "description":"Player that can create their own shot and score in isolation situations",
        "validPositions": ["PG", "SG", "SF", "PF", "C"],
        "profileWeights": {
            "dribbling": 0.30,
            "midRange": 0.25,
            "shotIq": 0.25,
            "3pt": 0.20,
        },
        "developmentWeights": {
            "dribbling": 1.3,
            "midRange": 1.3,
            "3pt": 1.3,
            "passing": 0.8,
            "shotIq": 1.2
        },
        "heightCaps": {
            "low": 69,
            "high": 87,
            "mode": 77
        },
        "ratingOverrides": {  
            "dribbling": [45, 85],
            "midRange": [45, 85],
            "3pt": [45, 85]        
        }
    },
    "elite_athlete": {
        "name": "Elite Athlete",
        "description":"Raw athleticism and physical tools that could translate to elite play",
        "validPositions": ["PG", "SG", "SF", "PF", "C"],
        "profileWeights": {
            "speed": 0.30,
            "vertical": 0.30,
            "strength": 0.20,
            "drivingDunk": 0.20,
        },
        "developmentWeights": {
            "drivingDunk": 1.3,
            "defensiveRebounding": 1.3,
            "speed": 1.3,
            "offensiveRebounding": 1.3,
            "3pt": 0.8,
            "midRange": 0.9,
            "freeThrow": 0.7
        },
        "heightCaps": {
            "low": 69,
            "high": 87,
            "mode": 77
        },
        "ratingOverrides": {       
            "drivingDunk": [50, 90],
            "defensiveRebounding": [40, 80],
            "speed": [50, 90],
            "offensiveRebounding": [40, 80]
        }
    },
    "paint_beast": {
        "name": "Paint Beast",
        "description":"Purely dominant force in the paint",
        "validPositions": ["PF", "C"],
        "profileWeights": {
            "insideScoring": 0.30,
            "strength": 0.25,
            "defensiveRebounding": 0.25,
            "offensiveRebounding": 0.20,
        },
        "developmentWeights": {
            "insideScoring": 1.4,
            "defensiveRebounding": 1.4,
            "offensiveRebounding": 1.4,
            "3pt": 0.8,
            "midRange": 0.8
        },
        "heightCaps": {
            "low": 77,
            "high": 87,
            "mode": 84
        },
        "ratingOverrides": {  
            "insideScoring": [50, 90],
            "defensiveRebounding": [45, 85],
            "offensiveRebounding": [45, 85]        
        }
    }
} as const satisfies Record<string, Archetype>;

export type ArchetypeId = keyof typeof ARCHETYPES;