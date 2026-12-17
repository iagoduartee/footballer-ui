import { useQuery } from "@tanstack/react-query";
import { useAuth } from "@/core/auth/AuthContext";
import { evaluationKeys } from "@/modules/evaluation/queries/evaluation.keys";
import { listCoachMatchEvaluations } from "@/modules/evaluation/services/coach-match-evaluation.service";

export function useCoachMatchEvaluationsQuery() {
  const { hasRole } = useAuth();
  const enabled = hasRole(["coach"]);

  return useQuery({
    queryKey: evaluationKeys.list(),
    queryFn: () => listCoachMatchEvaluations(),
    enabled,
  });
}
