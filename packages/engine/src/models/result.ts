export interface PlayResult {
    outcome: string;
    pointsScored: number;
    timeConsumed: number;
    playerInvolved: Record<string, string>;
    nextPossessionTeam: string;
    turnoverType?: string;
}