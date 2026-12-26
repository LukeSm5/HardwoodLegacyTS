export interface Team {
    id: string;
    name: string;
    city: string;
    state: string;
    homeArena: string;
    coachId: number;
    conference: string;
    roster: string[];
    record: Record<string, number>
    prestige: number;
    offensiveScheme: string;
    defensiveScheme: string;
}