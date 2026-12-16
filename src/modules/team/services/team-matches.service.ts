import { httpClient } from "@/core/api/httpClient";

export type TeamMatchSummary = {
  readonly id: string;
  readonly tournamentId: string;
  readonly tournamentName: string;
  readonly teamAId: string;
  readonly teamAName: string;
  readonly teamAScore: number | null;
  readonly teamAPrimaryColor: string | null;
  readonly teamASecondaryColor: string | null;
  readonly teamAAccentColor: string | null;
  readonly teamBId: string;
  readonly teamBName: string;
  readonly teamBScore: number | null;
  readonly teamBPrimaryColor: string | null;
  readonly teamBSecondaryColor: string | null;
  readonly teamBAccentColor: string | null;
  readonly matchDate: string | null;
  readonly location: string | null;
  readonly status: string;
};

export type TeamMatches = {
  readonly recent: readonly TeamMatchSummary[];
  readonly upcoming: readonly TeamMatchSummary[];
};

export async function getTeamMatches(teamId: string): Promise<TeamMatches> {
  const response = await httpClient.get<TeamMatches>(
    `/matches/by-team/${encodeURIComponent(teamId)}`,
  );
  return {
    recent: response.data.recent ?? [],
    upcoming: response.data.upcoming ?? [],
  };
}
