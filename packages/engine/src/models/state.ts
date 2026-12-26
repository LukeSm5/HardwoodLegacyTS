export interface GameState {
    homeScore: number;
    awayScore: number;
    teamFouls: Record<string, number>;
    playerFouls: Record<string, number>
    possessionTeam: string;
    timeRemaining: number;
    period: number;
    openingTeam: string;
}