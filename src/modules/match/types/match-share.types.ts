export type MatchShareHighlight = {
  readonly label: string;
};

export type MatchSharePayload = {
  readonly playerName: string;
  readonly rating: number;
  readonly goals: number;
  readonly assists: number;
  readonly highlights: MatchShareHighlight[];
  readonly teamAName: string;
  readonly teamBName: string;
  readonly scoreA: number;
  readonly scoreB: number;
  readonly tournamentName: string;
  readonly date: string;
};
