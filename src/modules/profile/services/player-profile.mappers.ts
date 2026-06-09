import type {
  CoachEvaluationAverages,
  CoachEvaluationAveragesApi,
  PlayerAchievementTotalApi,
  PlayerProfile,
  PlayerProfileApi,
  PlayerProfileMatchHistoryApi,
  PlayerProfileStatsApi,
} from "@/modules/profile/services/profile.service";
import type { Match } from "@/shared/types";
import {
  getAchievementSortIndex,
  isPlayerAchievementType,
} from "@/shared/constants/player-achievement-catalog";
import type { PlayerAchievementTotal } from "@/shared/types/player-achievement.types";
import { parseSystemRating, toOpponentShort } from "@/shared/utils";

function clampScoreOutOf5(value: number): number {
  if (!Number.isFinite(value)) {
    return 0;
  }

  return Math.min(5, Math.max(0, value));
}

function mapCoachEvaluationAveragesApi(
  dto: CoachEvaluationAveragesApi | null | undefined,
): CoachEvaluationAverages | null {
  if (!dto) {
    return null;
  }

  return {
    technicalScore: clampScoreOutOf5(dto.technicalScore),
    tacticalScore: clampScoreOutOf5(dto.tacticalScore),
    physicalScore: clampScoreOutOf5(dto.physicalScore),
    teamplayScore: clampScoreOutOf5(dto.teamplayScore),
    overallScore: clampScoreOutOf5(dto.overallScore),
    evaluationCount: Math.max(0, dto.evaluationCount ?? 0),
  };
}

function mapAchievementTotalsApi(
  dto: readonly PlayerAchievementTotalApi[] | undefined,
): PlayerAchievementTotal[] {
  if (!dto?.length) {
    return [];
  }

  return dto
    .flatMap((item): PlayerAchievementTotal[] => {
      const type = item.achievementType.trim();
      if (!isPlayerAchievementType(type) || item.count <= 0) {
        return [];
      }

      return [{ achievementType: type, count: item.count }];
    })
    .sort(
      (a, b) =>
        getAchievementSortIndex(a.achievementType) - getAchievementSortIndex(b.achievementType),
    );
}

function mapPlayerProfileStatsApi(dto: PlayerProfileStatsApi) {
  return {
    matchesPlayed: dto.matchesPlayed,
    totalGoals: dto.totalGoals,
    totalAssists: dto.totalAssists,
    averageRating: parseSystemRating(dto.averageRating),
    bestRating:
      dto.bestRating != null && dto.bestRating > 0
        ? parseSystemRating(dto.bestRating)
        : null,
  };
}

export function mapPlayerMatchHistoryApi(dto: PlayerProfileMatchHistoryApi): Match {
  return {
    id: dto.matchId,
    date: dto.matchDate,
    opponent: dto.opponent.name,
    opponentShort: toOpponentShort(dto.opponent.name),
    opponentId: dto.opponent.id,
    competition: dto.tournament.name,
    tournamentId: dto.tournament.id,
    scoreFor: dto.playerTeamScore,
    scoreAgainst: dto.opponentScore,
    result: dto.result,
    rating: parseSystemRating(dto.systemRating),
    goals: dto.goals,
    assists: dto.assists,
    isMvp: dto.isMvp ?? false,
  };
}

export function mapPlayerProfileApi(dto: PlayerProfileApi): PlayerProfile {
  return {
    player: dto.player,
    team: dto.team,
    stats: mapPlayerProfileStatsApi(dto.stats),
    recentMatches: (dto.recentMatches ?? []).map(mapPlayerMatchHistoryApi),
    coachEvaluationAverages: mapCoachEvaluationAveragesApi(dto.coachEvaluationAverages),
    achievementTotals: mapAchievementTotalsApi(dto.achievementTotals),
    tournamentAwards: dto.tournamentAwards ?? [],
  };
}
