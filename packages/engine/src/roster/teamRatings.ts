import type { RatingKey } from "../constants/player";
import { PACE_STYLES, OFFENSIVE_SCHEMES, DEFENSIVE_SCHEMES } from "../constants/team";
import type { Player } from "../models/player";

export type OffensiveScheme = keyof typeof OFFENSIVE_SCHEMES;
export type DefensiveScheme = keyof typeof DEFENSIVE_SCHEMES;
export type PaceStyle = keyof typeof PACE_STYLES;

export interface TeamRatings {
    roster: Player[];
    offensiveModifiers: Partial<Record<RatingKey, number>>;
    defensiveModifiers: Partial<Record<RatingKey, number>>;
    paceMultiplier: number;
}

function getOffensiveSchemeModifiers(scheme: OffensiveScheme): Partial<Record<RatingKey, number>> {
    if (!(scheme in OFFENSIVE_SCHEMES)) {
        throw new Error("Invalid scheme")
    }
    return OFFENSIVE_SCHEMES[scheme]
}

function getDefensiveSchemeModifiers(scheme: DefensiveScheme): Partial<Record<RatingKey, number>> {
    if (!(scheme in DEFENSIVE_SCHEMES)) {
        throw new Error("Invalid scheme")
    }
    return DEFENSIVE_SCHEMES[scheme]
}

function getPaceMultiplier(paceStyle: PaceStyle): number {
    if (!(paceStyle in PACE_STYLES)) {
        throw new Error("Invalid pace style")
    }
    return PACE_STYLES[paceStyle]
}

export function getTeamRatings(roster: Player[], offensiveScheme: OffensiveScheme, defensiveScheme: DefensiveScheme, paceStyle: PaceStyle): TeamRatings {
    const offensiveModifiers = getOffensiveSchemeModifiers(offensiveScheme)
    const defensiveModifiers = getDefensiveSchemeModifiers(defensiveScheme)
    const paceMultiplier = getPaceMultiplier(paceStyle)
    return {
        roster,
        offensiveModifiers,
        defensiveModifiers,
        paceMultiplier
    }
}