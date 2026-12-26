export interface Game {
    id: string;
    score: Record<string, number>
    stats: Record<string, Record<string, number>>;
    time: number;
}