import { useMutation, useQueryClient } from "@tanstack/react-query";
import { evaluationKeys } from "@/modules/evaluation/queries/evaluation.keys";
import { mapPlayersToSubmitPayload } from "@/modules/evaluation/services/coach-match-evaluation.mappers";
import { submitCoachMatchEvaluation } from "@/modules/evaluation/services/coach-match-evaluation.service";
import type { EvaluationPlayer } from "@/modules/evaluation/types/evaluation.types";

type SubmitCoachMatchEvaluationVariables = {
  readonly evaluationId: string;
  readonly players: readonly EvaluationPlayer[];
};

export function useSubmitCoachMatchEvaluationMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ evaluationId, players }: SubmitCoachMatchEvaluationVariables) => {
      const payload = mapPlayersToSubmitPayload(players);
      await submitCoachMatchEvaluation(evaluationId, payload);
    },
    onSuccess: (_data, variables) => {
      void queryClient.invalidateQueries({ queryKey: evaluationKeys.list() });
      void queryClient.invalidateQueries({
        queryKey: evaluationKeys.detail(variables.evaluationId),
      });
    },
  });
}
