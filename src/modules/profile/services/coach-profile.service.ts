import { ApiError } from "@/core/api/errors";
import { httpClient } from "@/core/api/httpClient";
import {
  mapCoachProfileApi,
  mapPublicCoachProfileApi,
} from "@/modules/profile/services/coach-profile.mappers";
import type { ProfilePlayer, ProfileTeam, ProfileUser } from "@/modules/profile/services/profile.service";
import type { MatchResult } from "@/shared/types";
import type { CoachEvaluationAverages } from "@/modules/profile/services/profile.service";

export type CoachProfileCoach = {
  id: string;
  licenseLevel: string | null;
  isAvailableForOffers: boolean;
  user: ProfileUser;
};

export type CoachProfileStats = {
  matchesCoached: number;
  wins: number;
  losses: number;
  draws: number;
  winRate: number;
  teamAverageRating: number | null;
};

export type CoachMatchHistoryItem = {
  id: string;
  date: string;
  opponent: string;
  opponentShort: string;
  opponentId: string;
  competition: string;
  tournamentId: string;
  scoreFor: number;
  scoreAgainst: number;
  result: MatchResult;
  mvpPlayerId: string | null;
  mvpPlayerName: string | null;
};

export type CoachProfileInternalInsights = {
  teamEvaluationAverages: CoachEvaluationAverages | null;
  rosterPlayerCount: number;
};

export type CoachProfile = {
  coach: CoachProfileCoach;
  team: ProfileTeam | null;
  roster: readonly ProfilePlayer[];
  stats: CoachProfileStats;
  matchHistory: readonly CoachMatchHistoryItem[];
  internalInsights: CoachProfileInternalInsights | null;
};

export type CoachProfileCoachApi = {
  readonly id: string;
  readonly licenseLevel: string | null;
  readonly isAvailableForOffers: boolean;
  readonly user: ProfileUser;
};

export type CoachProfileStatsApi = {
  readonly matchesCoached: number;
  readonly wins: number;
  readonly losses: number;
  readonly draws: number;
  readonly winRate: number;
  readonly teamAverageRating: number | string | null;
};

export type CoachMatchHistoryItemApi = {
  readonly matchId: string;
  readonly matchDate: string | null;
  readonly opponent: { readonly id: string; readonly name: string };
  readonly tournament: { readonly id: string; readonly name: string };
  readonly result: MatchResult;
  readonly coachTeamScore: number;
  readonly opponentScore: number;
  readonly mvpPlayer: { readonly id: string; readonly name: string } | null;
};

export type CoachProfileInternalInsightsApi = {
  readonly teamEvaluationAverages: {
    readonly technicalScore: number | null;
    readonly tacticalScore: number | null;
    readonly physicalScore: number | null;
    readonly teamplayScore: number | null;
    readonly overallScore: number | null;
    readonly evaluationCount: number;
  } | null;
  readonly rosterPlayerCount: number;
};

export type CoachProfileApi = {
  readonly coach: CoachProfileCoachApi;
  readonly team: ProfileTeam | null;
  readonly roster: readonly ProfilePlayer[];
  readonly stats: CoachProfileStatsApi;
  readonly matchHistory: readonly CoachMatchHistoryItemApi[];
  readonly internalInsights?: CoachProfileInternalInsightsApi | null;
};

export async function getCoachProfile(signal?: AbortSignal): Promise<CoachProfile> {
  const response = await httpClient.get<CoachProfileApi>("/coaches/me/profile", { signal });
  return mapCoachProfileApi(response.data);
}

export async function getPublicCoachProfile(
  coachId: string,
  signal?: AbortSignal,
): Promise<CoachProfile> {
  const trimmed = coachId.trim();
  if (!trimmed) {
    throw new ApiError("Perfil não encontrado.", 400);
  }

  const response = await httpClient.get<CoachProfileApi>(
    `/coaches/profiles/${encodeURIComponent(trimmed)}/public`,
    { signal },
  );

  return mapPublicCoachProfileApi(response.data);
}
