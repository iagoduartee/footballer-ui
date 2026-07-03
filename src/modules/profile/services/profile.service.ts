import { ApiError } from "@/core/api/errors";
import { httpClient } from "@/core/api/httpClient";
import { mapPlayerProfileApi } from "@/modules/profile/services/player-profile.mappers";
import type { Match, MatchResult } from "@/shared/types";
import type { PlayerAchievementTotal } from "@/shared/types/player-achievement.types";
import type { PlayerTournamentAward } from "@/modules/tournament-hub/types/tournament-award.types";

export type ProfileUser = {
  id: string;
  name: string;
  email: string;
  username: string | null;
  birthdate: string | null;
  createdAt: string;
  city?: string | null;
  state?: string | null;
  about?: string | null;
};

export type ProfilePlayer = {
  id: string;
  position: string;
  foot: string;
  height: number;
  isAvailableForOffers: boolean;
  user: ProfileUser;
};

export type ProfileCoach = {
  id: string;
  name: string;
};

export type ProfileTeam = {
  id: string;
  name: string;
  primaryColor?: string | null;
  secondaryColor?: string | null;
  accentColor?: string | null;
  coach: ProfileCoach;
};

export type PlayerProfileNamedEntityApi = {
  readonly id: string;
  readonly name: string;
};

export type PlayerProfileMatchHistoryApi = {
  readonly matchId: string;
  readonly matchDate: string;
  readonly opponent: PlayerProfileNamedEntityApi;
  readonly tournament: PlayerProfileNamedEntityApi;
  readonly result: MatchResult;
  readonly playerTeamScore: number;
  readonly opponentScore: number;
  readonly goals: number;
  readonly assists: number;
  readonly isMvp: boolean;
  readonly systemRating: string | number | null;
};

export type PlayerProfileStatsApi = {
  readonly matchesPlayed: number;
  readonly totalGoals: number;
  readonly totalAssists: number;
  readonly averageRating: number;
  readonly bestRating: number | null;
};

export type PlayerAchievementTotalApi = {
  readonly achievementType: string;
  readonly count: number;
};

export type CoachEvaluationAveragesApi = {
  readonly technicalScore: number;
  readonly tacticalScore: number;
  readonly physicalScore: number;
  readonly teamplayScore: number;
  readonly overallScore: number;
  readonly evaluationCount: number;
};

export type CoachEvaluationAverages = {
  readonly technicalScore: number;
  readonly tacticalScore: number;
  readonly physicalScore: number;
  readonly teamplayScore: number;
  readonly overallScore: number;
  readonly evaluationCount: number;
};

export type PlayerProfileApi = {
  readonly player: ProfilePlayer;
  readonly team: ProfileTeam | null;
  readonly stats: PlayerProfileStatsApi;
  readonly recentMatches: readonly PlayerProfileMatchHistoryApi[];
  readonly coachEvaluationAverages?: CoachEvaluationAveragesApi | null;
  readonly achievementTotals?: readonly PlayerAchievementTotalApi[];
  readonly tournamentAwards?: readonly PlayerTournamentAward[];
};

export type PlayerProfileStats = {
  readonly matchesPlayed: number;
  readonly totalGoals: number;
  readonly totalAssists: number;
  readonly averageRating: number;
  readonly bestRating: number | null;
};

export type PlayerMatchHistoryPageApi = {
  readonly items: readonly PlayerProfileMatchHistoryApi[];
  readonly nextCursor: string | null;
};

export type PlayerMatchHistoryPage = {
  readonly items: readonly Match[];
  readonly nextCursor: string | null;
};

export type PlayerProfile = {
  readonly player: ProfilePlayer;
  readonly team: ProfileTeam | null;
  readonly stats: PlayerProfileStats;
  readonly recentMatches: readonly Match[];
  readonly coachEvaluationAverages: CoachEvaluationAverages | null;
  readonly achievementTotals: readonly PlayerAchievementTotal[];
  readonly tournamentAwards: readonly PlayerTournamentAward[];
};

export async function getPlayerProfile(signal?: AbortSignal): Promise<PlayerProfile> {
  const response = await httpClient.get<PlayerProfileApi>("/players/me/profile", { signal });
  return mapPlayerProfileApi(response.data);
}

export async function getPublicPlayerProfile(
  playerId: string,
  signal?: AbortSignal,
): Promise<PlayerProfile> {
  const trimmed = playerId.trim();
  if (!trimmed) {
    throw new ApiError("Perfil não encontrado.", 400);
  }

  const response = await httpClient.get<PlayerProfileApi>(
    `/players/profiles/${encodeURIComponent(trimmed)}/public`,
    { signal },
  );

  return mapPlayerProfileApi(response.data);
}
