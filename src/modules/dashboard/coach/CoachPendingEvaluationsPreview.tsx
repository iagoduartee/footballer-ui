import { useNavigate } from "react-router-dom";
import { APP_ROUTE_PATHS } from "@/core/auth/role-config";
import { ApiError } from "@/core/api/errors";
import { Button } from "@/shared/components/ui/button";
import { formatMatchDate } from "@/shared/utils";
import { useCoachMatchEvaluationsQuery } from "@/modules/evaluation/queries/useCoachMatchEvaluationsQuery";
import {
  DASHBOARD_PENDING_PREVIEW_LIMIT,
  splitCoachMatchEvaluations,
} from "@/modules/evaluation/services/split-coach-match-evaluations";

function formatEvaluationDate(date: string | null): string {
  if (!date) return "Data a definir";
  return formatMatchDate(date);
}

function evaluationErrorMessage(error: unknown): string {
  if (error instanceof ApiError) return error.message;
  return "Não foi possível carregar as avaliações.";
}

export function CoachPendingEvaluationsPreview() {
  const navigate = useNavigate();
  const { data, isLoading, isError, error } = useCoachMatchEvaluationsQuery();
  const pending = splitCoachMatchEvaluations(data ?? []).pending;
  const preview = pending.slice(0, DASHBOARD_PENDING_PREVIEW_LIMIT);

  return (
    <div className="overflow-hidden rounded-xl border border-border bg-card">
      {isLoading ? (
        <p className="px-3 py-8 text-center text-sm text-muted-foreground">
          Carregando avaliações...
        </p>
      ) : null}
      {isError ? (
        <p className="px-3 py-8 text-center text-sm text-destructive">
          {evaluationErrorMessage(error)}
        </p>
      ) : null}
      {!isLoading && !isError && preview.length === 0 ? (
        <p className="px-3 py-8 text-center text-sm text-muted-foreground">
          Nenhuma avaliação pendente.
        </p>
      ) : null}
      {!isLoading && !isError && preview.length > 0 ? (
        <ul className="divide-y divide-border">
          {preview.map((evaluation) => (
            <li
              key={evaluation.id}
              className="flex flex-col gap-3 px-3 py-2.5 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="min-w-0">
                <p className="truncate text-sm font-medium">
                  {evaluation.teamA} <span className="text-muted-foreground">vs</span>{" "}
                  {evaluation.teamB}
                </p>
                <p className="mt-0.5 font-mono text-xs text-muted-foreground">
                  {formatEvaluationDate(evaluation.date)}
                </p>
              </div>
              <Button
                type="button"
                size="sm"
                className="h-8 shrink-0 text-xs"
                onClick={() => {
                  void navigate(`${APP_ROUTE_PATHS.evaluations}/${evaluation.id}`, {
                    state: { from: "dashboard" },
                  });
                }}
              >
                Avaliar
              </Button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
