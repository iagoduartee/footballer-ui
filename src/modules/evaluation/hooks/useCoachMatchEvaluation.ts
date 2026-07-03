import { useCallback, useEffect, useMemo, useState } from "react";
import { useCoachMatchEvaluationQuery } from "@/modules/evaluation/queries/useCoachMatchEvaluationQuery";
import { useSubmitCoachMatchEvaluationMutation } from "@/modules/evaluation/queries/useSubmitCoachMatchEvaluationMutation";
import {
  applyDraftToPlayers,
  buildCoachMatchEvaluationDraft,
  getCoachMatchEvaluationDraft,
  saveCoachMatchEvaluationDraft,
} from "@/modules/evaluation/services/evaluation.service";
import {
  isPlayerFullyRated,
  type EvaluationPlayer,
  type MatchEvaluationContext,
  type PlayerRatingField,
} from "@/modules/evaluation/types/evaluation.types";

type UseCoachMatchEvaluationOptions = {
  evaluationId: string;
};

type UseCoachMatchEvaluationState = {
  context: MatchEvaluationContext | null;
  players: EvaluationPlayer[];
  isLoading: boolean;
  isError: boolean;
  error: string | null;
  isSubmitting: boolean;
  isReadOnly: boolean;
  completedCount: number;
  isComplete: boolean;
  updateRating: (playerId: string, field: PlayerRatingField, value: number) => void;
  updateNotes: (playerId: string, notes: string) => void;
  saveDraft: () => void;
  submit: () => Promise<void>;
};

function clonePlayers(players: EvaluationPlayer[]): EvaluationPlayer[] {
  return players.map((player) => ({
    ...player,
    matchStats: { ...player.matchStats },
    ratings: { ...player.ratings },
    notes: player.notes ?? "",
  }));
}

function toContextWithoutPlayers(
  detail: MatchEvaluationContext,
): MatchEvaluationContext {
  return {
    evaluationId: detail.evaluationId,
    matchId: detail.matchId,
    teamA: detail.teamA,
    teamB: detail.teamB,
    coachTeamName: detail.coachTeamName,
    date: detail.date,
    matchStatus: detail.matchStatus,
    scoreA: detail.scoreA,
    scoreB: detail.scoreB,
    isSubmitted: detail.isSubmitted,
    players: [],
  };
}

export function useCoachMatchEvaluation({
  evaluationId,
}: UseCoachMatchEvaluationOptions): UseCoachMatchEvaluationState {
  const { data, isLoading, isError, error } = useCoachMatchEvaluationQuery(evaluationId);
  const submitMutation = useSubmitCoachMatchEvaluationMutation();
  const [context, setContext] = useState<MatchEvaluationContext | null>(null);
  const [players, setPlayers] = useState<EvaluationPlayer[]>([]);

  useEffect(() => {
    if (!data) {
      setContext(null);
      setPlayers([]);
      return;
    }

    const playerIds = data.players.map((player) => player.id);
    const draft = getCoachMatchEvaluationDraft(data.evaluationId, playerIds);
    const mergedPlayers = data.isSubmitted
      ? data.players
      : applyDraftToPlayers(data.players, draft);
    const isSubmitted = data.isSubmitted || draft.submitted;

    setContext({ ...toContextWithoutPlayers(data), isSubmitted });
    setPlayers(clonePlayers(mergedPlayers));
  }, [data]);

  const isReadOnly = context?.isSubmitted ?? false;

  const completedCount = useMemo(
    () => players.filter((player) => isPlayerFullyRated(player.ratings)).length,
    [players],
  );

  const isComplete = players.length > 0 && completedCount === players.length;

  const updateRating = useCallback(
    (playerId: string, field: PlayerRatingField, value: number) => {
      if (isReadOnly) return;
      setPlayers((current) =>
        current.map((player) =>
          player.id === playerId
            ? {
                ...player,
                ratings: { ...player.ratings, [field]: value },
              }
            : player,
        ),
      );
    },
    [isReadOnly],
  );

  const updateNotes = useCallback(
    (playerId: string, notes: string) => {
      if (isReadOnly) return;
      setPlayers((current) =>
        current.map((player) => (player.id === playerId ? { ...player, notes } : player)),
      );
    },
    [isReadOnly],
  );

  const saveDraft = useCallback(() => {
    if (!context || isReadOnly) return;
    const draft = buildCoachMatchEvaluationDraft(context.evaluationId, players, false);
    saveCoachMatchEvaluationDraft(context.evaluationId, draft);
  }, [context, isReadOnly, players]);

  const submit = useCallback(async () => {
    if (!context || !isComplete || isReadOnly) return;

    await submitMutation.mutateAsync({
      evaluationId: context.evaluationId,
      players,
    });

    const draft = buildCoachMatchEvaluationDraft(context.evaluationId, players, true);
    saveCoachMatchEvaluationDraft(context.evaluationId, draft);
    setContext((current) => (current ? { ...current, isSubmitted: true } : current));
  }, [context, isComplete, isReadOnly, players, submitMutation]);

  const errorMessage =
    error instanceof Error ? error.message : isError ? "Não foi possível carregar a avaliação." : null;

  return {
    context,
    players,
    isLoading,
    isError,
    error: errorMessage,
    isSubmitting: submitMutation.isPending,
    isReadOnly,
    completedCount,
    isComplete,
    updateRating,
    updateNotes,
    saveDraft,
    submit,
  };
}
