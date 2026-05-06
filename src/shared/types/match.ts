import type { Position } from "./position";

export type MatchResult = "W" | "D" | "L";

export type Match = {
  id: string;
  opponent: string;
  opponentShort: string;
  competition: string;
  homeAway: "H" | "A";
  scoreFor: number;
  scoreAgainst: number;
  result: MatchResult;
  rating: number;
  position: Position;
  minutes: number;
  goals: number;
  assists: number;
  date: string;
};
