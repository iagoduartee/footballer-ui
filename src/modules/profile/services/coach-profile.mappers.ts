import type {
  CoachMatchHistoryItem,
  CoachMatchHistoryItemApi,
  CoachProfile,
  CoachProfileApi,
  CoachProfileInternalInsights,
  CoachProfileInternalInsightsApi,
  CoachProfileStats,
  CoachProfileStatsApi,
} from "@/modules/profile/services/coach-profile.service";
import { parseSystemRating, toOpponentShort } from "@/shared/utils";

function mapCoachProfileStatsApi(dto: CoachProfileStatsApi): CoachProfileStats {
  return {
    matchesCoached: dto.matchesCoached,
    wins: dto.wins,
    losses: dto.losses,
    draws: dto.draws,
    winRate: dto.winRate,
    teamAverageRating: parseSystemRating(dto.teamAverageRating),
  };
}

function mapCoachEvaluationAveragesApi(
  dto: CoachProfileInternalInsightsApi["teamEvaluationAverages"],
): CoachProfileInternalInsights["teamEvaluationAverages"] {
  if (!dto) {
    return null;
  }

  return {
    technicalScore: dto.technicalScore ?? 0,
    tacticalScore: dto.tacticalScore ?? 0,
    physicalScore: dto.physicalScore ?? 0,
    teamplayScore: dto.teamplayScore ?? 0,
    overallScore: dto.overallScore ?? 0,
    evaluationCount: dto.evaluationCount ?? 0,
  };
}

function mapCoachMatchHistoryApi(dto: CoachMatchHistoryItemApi): CoachMatchHistoryItem {
  return {
    id: dto.matchId,
    date: dto.matchDate ?? "",
    opponent: dto.opponent.name,
    opponentShort: toOpponentShort(dto.opponent.name),
    opponentId: dto.opponent.id,
    competition: dto.tournament.name,
    tournamentId: dto.tournament.id,
    scoreFor: dto.coachTeamScore,
    scoreAgainst: dto.opponentScore,
    result: dto.result,
    mvpPlayerId: dto.mvpPlayer?.id ?? null,
    mvpPlayerName: dto.mvpPlayer?.name ?? null,
  };
}

function mapInternalInsightsApi(
  dto: CoachProfileInternalInsightsApi | null | undefined,
): CoachProfileInternalInsights | null {
  if (!dto) {
    return null;
  }

  return {
    teamEvaluationAverages: mapCoachEvaluationAveragesApi(dto.teamEvaluationAverages),
    rosterPlayerCount: dto.rosterPlayerCount,
  };
}

function mapBaseCoachProfileApi(dto: CoachProfileApi): CoachProfile {
  return {
    coach: dto.coach,
    team: dto.team,
    roster: dto.roster ?? [],
    stats: mapCoachProfileStatsApi(dto.stats),
    matchHistory: (dto.matchHistory ?? []).map(mapCoachMatchHistoryApi),
    internalInsights: null,
  };
}

export function mapCoachProfileApi(dto: CoachProfileApi): CoachProfile {
  return {
    ...mapBaseCoachProfileApi(dto),
    internalInsights: mapInternalInsightsApi(dto.internalInsights),
  };
}

export function mapPublicCoachProfileApi(dto: CoachProfileApi): CoachProfile {
  return mapBaseCoachProfileApi(dto);
}
