import { Loader2 } from "lucide-react";
import { ApiError } from "@/core/api/errors";
import { FeedbackBox } from "@/shared/components/FeedbackBox";
import { CoachEvaluationSection } from "@/modules/evaluation/components/CoachEvaluationSection";
import { useCoachMatchEvaluationsQuery } from "@/modules/evaluation/queries/useCoachMatchEvaluationsQuery";
import { splitCoachMatchEvaluations } from "@/modules/evaluation/services/split-coach-match-evaluations";

function evaluationErrorMessage(error: unknown): string {
  if (error instanceof ApiError) return error.message;
  return "Não foi possível carregar as avaliações.";
}

export function CoachEvaluationsPage() {
  const { data, isLoading, isError, error } = useCoachMatchEvaluationsQuery();
  const { pending, past } = splitCoachMatchEvaluations(data ?? []);

  return (
    <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6 lg:px-8">
      <div className="mb-6">
        <p className="text-xs uppercase tracking-widest text-muted-foreground">Técnico</p>
        <h1 className="font-display text-3xl font-bold">Avaliações</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Partidas que ainda precisam de nota e as que você já enviou.
        </p>
      </div>

      {isLoading ? (
        <div className="flex items-center justify-center gap-2 py-16 text-sm text-muted-foreground">
          <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
          Carregando avaliações...
        </div>
      ) : null}

      {isError ? (
        <FeedbackBox
          variant="error"
          title="Não foi possível carregar as avaliações"
          description={evaluationErrorMessage(error)}
        />
      ) : null}

      {!isLoading && !isError ? (
        <div className="space-y-6">
          <CoachEvaluationSection
            title="Pendentes"
            emptyLabel="Nenhuma avaliação pendente."
            evaluations={pending}
            origin="list"
          />
          <CoachEvaluationSection
            title="Passadas"
            emptyLabel="Nenhuma avaliação enviada."
            evaluations={past}
            origin="list"
          />
        </div>
      ) : null}
    </div>
  );
}
