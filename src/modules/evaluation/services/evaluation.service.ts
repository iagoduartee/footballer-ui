import {
  createEmptyRatings,
  type CoachMatchEvaluationDraft,
  type EvaluationPlayer,
  type PlayerRatingScores,
} from "@/modules/evaluation/types/evaluation.types";

/** In-memory drafts until a backend draft endpoint exists. Not persisted across reloads. */
const matchEvaluationDrafts = new Map<string, CoachMatchEvaluationDraft>();

export function buildCoachMatchEvaluationDraft(
  evaluationId: string,
  players: readonly EvaluationPlayer[],
  submitted = false,
): CoachMatchEvaluationDraft {
  return {
    evaluationId,
    playerRatings: Object.fromEntries(
      players.map((player) => [player.id, { ...player.ratings }]),
    ),
    playerNotes: Object.fromEntries(
      players.map((player) => [player.id, player.notes ?? ""]),
    ),
    submitted,
  };
}

export function getCoachMatchEvaluationDraft(
  evaluationId: string,
  playerIds: readonly string[],
): CoachMatchEvaluationDraft {
  const existing = matchEvaluationDrafts.get(evaluationId);
  if (existing) {
    return existing;
  }

  const draft: CoachMatchEvaluationDraft = {
    evaluationId,
    playerRatings: Object.fromEntries(
      playerIds.map((playerId) => [playerId, createEmptyRatings()]),
    ),
    playerNotes: Object.fromEntries(playerIds.map((playerId) => [playerId, ""])),
    submitted: false,
  };
  matchEvaluationDrafts.set(evaluationId, draft);
  return draft;
}

export function saveCoachMatchEvaluationDraft(
  evaluationId: string,
  draft: CoachMatchEvaluationDraft,
): CoachMatchEvaluationDraft {
  matchEvaluationDrafts.set(evaluationId, draft);
  return draft;
}

export function applyDraftToPlayers(
  players: readonly EvaluationPlayer[],
  draft: CoachMatchEvaluationDraft,
): EvaluationPlayer[] {
  return players.map((player) => ({
    ...player,
    ratings: {
      ...createEmptyRatings(),
      ...(draft.playerRatings[player.id] ?? player.ratings),
    },
    notes: draft.playerNotes[player.id] ?? player.notes ?? "",
  }));
}
