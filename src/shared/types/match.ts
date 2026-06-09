export type MatchResult = "W" | "D" | "L";

export type Match = {
  id: string;
  opponent: string;
  opponentShort: string;
  opponentId?: string;
  competition: string;
  tournamentId?: string;
  homeAway?: "H" | "A";
  scoreFor: number;
  scoreAgainst: number;
  result: MatchResult;
  rating: number;
  goals: number;
  assists: number;
  isMvp?: boolean;
  date: string;
};
