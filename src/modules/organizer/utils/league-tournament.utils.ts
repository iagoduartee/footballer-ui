export type TournamentType = "LEAGUE" | "KNOCKOUT";

export type LeagueFormat = "SINGLE_LEG" | "DOUBLE_LEG";

export type TournamentStandingRow = {
  readonly position: number;
  readonly teamId: string;
  readonly teamName: string;
  readonly played: number;
  readonly wins: number;
  readonly draws: number;
  readonly losses: number;
  readonly goalsScored: number;
  readonly goalsConceded: number;
  readonly goalDifference: number;
  readonly points: number;
  readonly yellowCards: number;
  readonly redCards: number;
};

export function computeLeaguePreview(teamCount: number): {
  readonly rounds: number;
  readonly matches: number;
} {
  if (teamCount < 2) {
    return { rounds: 0, matches: 0 };
  }
  return {
    rounds: teamCount % 2 === 0 ? teamCount - 1 : teamCount,
    matches: (teamCount * (teamCount - 1)) / 2,
  };
}

export function formatTournamentTypeLabel(type: TournamentType): string {
  if (type === "KNOCKOUT") return "Mata-mata";
  return "Pontos corridos";
}

export function formatLeagueFormatLabel(format: LeagueFormat): string {
  if (format === "DOUBLE_LEG") return "Ida e volta";
  return "Turno único";
}
