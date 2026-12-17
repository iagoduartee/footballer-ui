import { Link, useNavigate } from "react-router-dom";
import { APP_ROUTE_PATHS } from "@/core/auth/role-config";
import { Button } from "@/shared/components/ui/button";
import { entityPaths } from "@/shared/navigation/entity-paths";
import { formatMatchDate } from "@/shared/utils";
import type {
  CoachEvaluationOrigin,
  CoachMatchEvaluationListItem,
} from "@/modules/evaluation/types/evaluation.types";

type CoachEvaluationCardProps = {
  readonly evaluation: CoachMatchEvaluationListItem;
  readonly origin: CoachEvaluationOrigin;
};

function formatEvaluationDate(date: string | null): string {
  if (!date) return "Data a definir";
  return formatMatchDate(date);
}

function formatScore(scoreA: number | null, scoreB: number | null): string | null {
  if (scoreA == null || scoreB == null) return null;
  return `${scoreA}–${scoreB}`;
}

export function CoachEvaluationCard({ evaluation, origin }: CoachEvaluationCardProps) {
  const navigate = useNavigate();
  const evaluationPath = `${APP_ROUTE_PATHS.evaluations}/${evaluation.id}`;
  const score = formatScore(evaluation.scoreA, evaluation.scoreB);
  const openEvaluation = () => {
    void navigate(evaluationPath, { state: { from: origin } });
  };

  return (
    <li
      className="flex cursor-pointer flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center sm:justify-between"
      onClick={openEvaluation}
    >
      <div className="min-w-0 flex-1 text-left">
        <p className="text-sm font-medium">
          <Link
            to={entityPaths.match(evaluation.matchId)}
            className="hover:underline"
            onClick={(event) => event.stopPropagation()}
          >
            {evaluation.teamA} <span className="text-muted-foreground">vs</span> {evaluation.teamB}
          </Link>
          {score ? (
            <span className="ml-2 font-mono text-xs text-muted-foreground">{score}</span>
          ) : null}
        </p>
        <p className="mt-0.5 text-[11px] text-muted-foreground">
          <span>{evaluation.tournamentName}</span>
          <span aria-hidden> · </span>
          <span>{formatEvaluationDate(evaluation.date)}</span>
        </p>
      </div>
      <div className="flex shrink-0 items-center gap-2">
        <span
          className={
            evaluation.isSubmitted
              ? "inline-flex items-center rounded-md bg-primary/15 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-primary"
              : "inline-flex items-center rounded-md bg-yellow-500/15 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-yellow-500"
          }
        >
          {evaluation.isSubmitted ? "Avaliada" : "Pendente"}
        </span>
        <Button
          type="button"
          size="sm"
          variant={evaluation.isSubmitted ? "outline" : "default"}
          className="h-8 text-xs"
          onClick={(event) => {
            event.stopPropagation();
            openEvaluation();
          }}
        >
          {evaluation.isSubmitted ? "Ver" : "Avaliar"}
        </Button>
      </div>
    </li>
  );
}
