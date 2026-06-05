import { useQuery } from "@tanstack/react-query";
import { useAuth } from "@/core/auth/AuthContext";
import { evaluationKeys } from "@/modules/evaluation/queries/evaluation.keys";
import { getCoachMatchEvaluationDetail } from "@/modules/evaluation/services/coach-match-evaluation.service";

export function useCoachMatchEvaluationQuery(evaluationId: string) {
  const { hasRole } = useAuth();
  const enabled = hasRole(["coach"]) && Boolean(evaluationId.trim());

  return useQuery({
    queryKey: evaluationKeys.detail(evaluationId),
    queryFn: () => getCoachMatchEvaluationDetail(evaluationId),
    enabled,
  });
}
