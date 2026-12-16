import { formatStoredPositionLabel, parseFutsalPosition } from "@/components/PositionBadge";
import type { Position } from "@/shared/types";
import {
  createEmptyRatings,
  type CoachMatchEvaluationDetail,
  type EvaluationPlayer,
  type EvaluationPlayerMatchStats,
  type PlayerRatingScores,
} from "@/modules/evaluation/types/evaluation.types";
import type {
  CoachMatchEvaluationDetailApi,
  CoachMatchEvaluationPlayerEvaluationApi,
  CoachMatchEvaluationSubmitApi,
} from "@/modules/evaluation/services/coach-match-evaluation.service";

function mapMatchPlayerStats(
  stat: CoachMatchEvaluationDetailApi["players"][number]["matchPlayerStat"],
): EvaluationPlayerMatchStats {
  return {
    played: stat.didPlay,
    goals: stat.goals,
    assists: stat.assists,
    yellow: stat.yellowCards,
    red: stat.redCards,
    isMvp: stat.isMvp,
  };
}

function mapPosition(position: string): { position: Position; positionLabel: string } {
  const trimmed = position.trim();
  const parsed = parseFutsalPosition(trimmed);
  return {
    position: parsed ?? "Fixo",
    positionLabel: formatStoredPositionLabel(trimmed) || "N/A",
  };
}

function mapPlayerEvaluationToRatings(
  evaluation: CoachMatchEvaluationPlayerEvaluationApi,
): PlayerRatingScores {
  return {
    tactical_rating: evaluation.tacticalScore,
    physical_rating: evaluation.physicalScore,
    technical_rating: evaluation.technicalScore,
    team_play: evaluation.teamplayScore,
  };
}

export function mapCoachMatchEvaluationDetailApi(
  dto: CoachMatchEvaluationDetailApi,
): CoachMatchEvaluationDetail {
  const coachTeamName = dto.players[0]?.teamName ?? dto.match.teamA.name;

  const players: EvaluationPlayer[] = dto.players.map((player, index) => {
    const { position, positionLabel } = mapPosition(player.position);
    return {
      id: player.playerId,
      name: player.name,
      username: player.username,
      position,
      positionLabel,
      number: index + 1,
      teamId: player.teamId,
      matchStats: mapMatchPlayerStats(player.matchPlayerStat),
      ratings: player.playerEvaluation
        ? mapPlayerEvaluationToRatings(player.playerEvaluation)
        : createEmptyRatings(),
    };
  });

  return {
    evaluationId: dto.id,
    matchId: dto.match.id,
    teamA: dto.match.teamA.name,
    teamB: dto.match.teamB.name,
    coachTeamName,
    date: dto.match.matchDate,
    matchStatus: dto.match.status,
    scoreA: dto.match.teamAScore,
    scoreB: dto.match.teamBScore,
    isSubmitted: dto.isSubmitted,
    players,
  };
}

export function mapPlayersToSubmitPayload(
  players: readonly EvaluationPlayer[],
): CoachMatchEvaluationSubmitApi {
  return {
    playerEvaluations: players.map((player) => ({
      playerId: player.id,
      tacticalScore: player.ratings.tactical_rating,
      physicalScore: player.ratings.physical_rating,
      technicalScore: player.ratings.technical_rating,
      teamplayScore: player.ratings.team_play,
    })),
  };
}
