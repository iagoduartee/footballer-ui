import { useState } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, ClipboardCheck, Loader2, Save, Send } from "lucide-react";
import { ApiError } from "@/core/api/errors";
import { APP_ROUTE_PATHS } from "@/core/auth/role-config";
import { FixedActionFooter } from "@/shared/components/FixedActionFooter";
import { FeedbackBox, type FeedbackVariant } from "@/shared/components/FeedbackBox";
import { Button } from "@/shared/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/shared/components/ui/dialog";
import { MatchEvaluationHeader } from "@/modules/evaluation/components/MatchEvaluationHeader";
import { PlayerEvaluationRow } from "@/modules/evaluation/components/PlayerEvaluationRow";
import { useCoachMatchEvaluation } from "@/modules/evaluation/hooks/useCoachMatchEvaluation";
import { RATING_FIELDS } from "@/modules/evaluation/types/evaluation.types";

function evaluationReturnTarget(state: unknown): { readonly to: string; readonly label: string } {
  const from =
    typeof state === "object" && state !== null && "from" in state
      ? (state as { from?: unknown }).from
      : null;
  if (from === "dashboard") {
    return { to: APP_ROUTE_PATHS.dashboard, label: "Voltar ao painel" };
  }
  if (from === "team") {
    return { to: APP_ROUTE_PATHS.team, label: "Voltar ao time" };
  }
  return { to: APP_ROUTE_PATHS.evaluations, label: "Voltar às avaliações" };
}

export function CoachMatchEvaluationPage() {
  const { evaluationId = "" } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const returnTarget = evaluationReturnTarget(location.state);
  const [feedback, setFeedback] = useState<{
    variant: FeedbackVariant;
    title: string;
    description?: string;
  } | null>(null);
  const [confirmOpen, setConfirmOpen] = useState(false);

  const {
    context,
    players,
    isLoading,
    isError,
    error,
    isSubmitting,
    isReadOnly,
    completedCount,
    isComplete,
    updateRating,
    updateNotes,
    saveDraft,
    submit,
  } = useCoachMatchEvaluation({ evaluationId });

  const handleSaveDraft = () => {
    saveDraft();
    setFeedback({
      variant: "info",
      title: "Rascunho salvo",
      description: "Salvo nesta sessão. Você pode continuar editando antes de enviar.",
    });
  };

  const handleSubmit = async () => {
    try {
      await submit();
      setConfirmOpen(false);
      setFeedback({
        variant: "success",
        title: "Avaliações enviadas",
        description: "As notas dos jogadores foram registradas com sucesso.",
      });
      window.setTimeout(() => {
        navigate(APP_ROUTE_PATHS.evaluations);
      }, 800);
    } catch (submitError) {
      setFeedback({
        variant: "error",
        title: "Erro ao enviar",
        description:
          submitError instanceof ApiError
            ? submitError.message
            : "Não foi possível enviar as avaliações. Tente novamente.",
      });
    }
  };

  if (isLoading) {
    return (
      <div className="mx-auto flex min-h-[320px] max-w-7xl flex-col items-center justify-center gap-3 px-4 py-6 sm:px-6 lg:px-8">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" aria-hidden />
        <p className="text-sm text-muted-foreground">Carregando avaliação...</p>
      </div>
    );
  }

  if (isError || !context) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <Link
          to={returnTarget.to}
          className="mb-4 inline-flex items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden />
          {returnTarget.label}
        </Link>
        <FeedbackBox
          variant="error"
          title={isError ? "Não foi possível carregar a avaliação" : "Avaliação não encontrada"}
          description={error ?? "Esta avaliação não existe ou foi removida."}
        />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 pb-28 sm:px-6 lg:px-8">
      <Link
        to={returnTarget.to}
        className="mb-4 inline-flex items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden />
        {returnTarget.label}
      </Link>

      <MatchEvaluationHeader context={context} isReadOnly={isReadOnly} />

      {feedback ? (
        <div className="mb-4">
          <FeedbackBox
            variant={feedback.variant}
            title={feedback.title}
            description={feedback.description}
            onDismiss={() => setFeedback(null)}
          />
        </div>
      ) : null}

      <div className="mb-4 rounded-xl border border-border bg-card p-4">
        <div className="flex items-center gap-2">
          <ClipboardCheck className="h-4 w-4 text-primary" aria-hidden />
          <span className="text-sm font-medium">Progresso</span>
        </div>
        <p className="mt-1 text-sm text-muted-foreground">
          <span className="font-semibold text-foreground">{completedCount}</span> de{" "}
          <span className="font-semibold text-foreground">{players.length}</span> jogadores com todas
          as notas preenchidas
        </p>
        <div className="mt-2 h-2 overflow-hidden rounded-full bg-muted">
          <div
            className="h-full rounded-full bg-primary transition-all"
            style={{
              width: players.length > 0 ? `${(completedCount / players.length) * 100}%` : "0%",
            }}
          />
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-border bg-card">
        <div className="border-b border-border bg-muted/40 px-4 py-2.5">
          <h2 className="font-display text-sm font-semibold uppercase tracking-wider">
            Jogadores da partida
          </h2>
          <p className="text-[11px] text-muted-foreground">
            Avalie cada jogador de 1 a 5 estrelas nos quatro critérios.
          </p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] text-sm">
            <thead className="bg-muted/30 text-[10px] uppercase tracking-wider text-muted-foreground">
              <tr>
                <th className="px-3 py-2 text-left font-medium">#</th>
                <th className="px-3 py-2 text-left font-medium">Jogador</th>
                <th className="px-3 py-2 text-left font-medium">Pos</th>
                <th className="px-3 py-2 text-center font-medium">Estatísticas</th>
                {RATING_FIELDS.map(({ label }) => (
                  <th key={label} className="px-3 py-2 text-center font-medium">
                    {label}
                  </th>
                ))}
                <th className="px-3 py-2 text-center font-medium">Notas</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {players.map((player) => (
                <PlayerEvaluationRow
                  key={player.id}
                  player={player}
                  readOnly={isReadOnly}
                  onRatingChange={updateRating}
                  onNotesChange={updateNotes}
                />
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {!isReadOnly ? (
        <FixedActionFooter>
          <div className="text-xs text-muted-foreground">
            <span className="font-semibold text-foreground">{completedCount}</span>/
            {players.length} completos
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" onClick={handleSaveDraft}>
              <Save className="mr-1 h-4 w-4" aria-hidden />
              Salvar rascunho
            </Button>
            <Button onClick={() => setConfirmOpen(true)} disabled={!isComplete || isSubmitting}>
              <Send className="mr-1 h-4 w-4" aria-hidden />
              Enviar avaliações
            </Button>
          </div>
        </FixedActionFooter>
      ) : null}

      <Dialog open={confirmOpen} onOpenChange={setConfirmOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Enviar avaliações?</DialogTitle>
            <DialogDescription>
              Após o envio, as notas dos jogadores não poderão ser editadas.
            </DialogDescription>
          </DialogHeader>
          <div className="rounded-md border border-border bg-muted/40 p-3 text-sm">
            <div className="flex flex-wrap items-center justify-center gap-2 font-display text-lg font-bold">
              <span className="truncate">{context.teamA}</span>
              <span className="font-mono tabular-nums">
                {context.scoreA} x {context.scoreB}
              </span>
              <span className="truncate">{context.teamB}</span>
            </div>
            <p className="mt-2 text-center text-xs text-muted-foreground">
              {players.length} jogador{players.length === 1 ? "" : "es"} avaliado
              {players.length === 1 ? "" : "s"}
            </p>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setConfirmOpen(false)} disabled={isSubmitting}>
              Cancelar
            </Button>
            <Button onClick={() => void handleSubmit()} disabled={isSubmitting}>
              {isSubmitting ? (
                <Loader2 className="mr-1 h-4 w-4 animate-spin" aria-hidden />
              ) : (
                <Send className="mr-1 h-4 w-4" aria-hidden />
              )}
              Confirmar envio
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
