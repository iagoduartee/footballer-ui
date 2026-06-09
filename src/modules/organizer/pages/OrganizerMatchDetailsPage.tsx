import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  AlertTriangle,
  ArrowLeft,
  CalendarDays,
  CheckCircle2,
  Loader2,
  Lock,
  MapPin,
  Plus,
  Save,
  Shield,
  Trophy,
  Users,
} from "lucide-react";
import { PositionBadge } from "@/components/PositionBadge";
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
import { Input } from "@/shared/components/ui/input";
import { Switch } from "@/shared/components/ui/switch";
import { cn, formatMatchDate } from "@/shared/utils";
import { AddMatchEventModal } from "@/modules/organizer/components/add-match-event-modal";
import { MatchEventTimeline } from "@/modules/organizer/components/match-event-timeline";
import { MatchStatusBadge } from "@/modules/organizer/components/OrganizerStatusBadges";
import { useOrganizerMatchDetails } from "@/modules/organizer/hooks/useOrganizerMatchDetails";
import {
  deriveRosterStatsFromEvents,
  deriveScoreFromEvents,
} from "@/modules/organizer/services/match-events.service";
import {
  getOrganizerMatchStatisticsDraft,
  getOrganizerMatches,
  saveOrganizerMatchStatisticsDraft,
} from "@/modules/organizer/services/organizer.service";
import type {
  OrganizerMatch,
  OrganizerMatchEvent,
  OrganizerMatchStatisticsDraft,
  OrganizerMvpSelection,
  OrganizerPlayerStats,
  OrganizerRosterPlayer,
} from "@/modules/organizer/types/organizer.types";

type Side = "A" | "B";

type OrganizerMatchStatisticsDraftMutable = {
  scoreA: number;
  scoreB: number;
  events: OrganizerMatchEvent[];
  statsA: Record<string, OrganizerPlayerStats>;
  statsB: Record<string, OrganizerPlayerStats>;
  mvp: OrganizerMvpSelection | null;
  finalized: boolean;
};

function cloneDraft(
  draft: OrganizerMatchStatisticsDraft,
): OrganizerMatchStatisticsDraftMutable {
  return {
    scoreA: draft.scoreA,
    scoreB: draft.scoreB,
    events: [...(draft.events ?? [])],
    statsA: { ...draft.statsA },
    statsB: { ...draft.statsB },
    mvp: draft.mvp,
    finalized: draft.finalized,
  };
}

export function OrganizerMatchDetailsPage() {
  const { matchId = "" } = useParams();
  const isPreview = !matchId;
  const navigate = useNavigate();
  const [feedback, setFeedback] = useState<{
    variant: FeedbackVariant;
    title: string;
    description?: string;
  } | null>(null);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [eventModalOpen, setEventModalOpen] = useState(false);

  const {
    isLoading,
    isError,
    error,
    context,
    match,
    rosterA,
    rosterB,
    saveDraft,
    finalizeMatch,
    isFinalizing,
  } = useOrganizerMatchDetails(matchId);

  const previewMatch = useMemo<OrganizerMatch>(() => {
    const fallback = getOrganizerMatches()[0];
    if (fallback) {
      return fallback;
    }
    return {
      id: "preview-match",
      tournamentId: "preview-tournament",
      teamA: "FC Porto",
      teamB: "SL Benfica",
      date: "2026-06-10",
      location: "Ginasio Municipal",
      status: "Scheduled",
      scoreA: 0,
      scoreB: 0,
    };
  }, []);

  const effectiveTournament = useMemo(
    () =>
      context ??
      (isPreview
        ? {
          match: previewMatch,
          teamA: {
            id: "preview-team-a",
            name: previewMatch.teamA,
            coach: { id: "preview-coach-a", name: "Técnico A" },
            players: [],
          },
          teamB: {
            id: "preview-team-b",
            name: previewMatch.teamB,
            coach: { id: "preview-coach-b", name: "Técnico B" },
            players: [],
          },
        }
        : null),
    [context, isPreview, previewMatch],
  );

  const effectiveMatch = useMemo<OrganizerMatch | null>(
    () => match ?? (isPreview ? previewMatch : null),
    [isPreview, match, previewMatch],
  );

  const resolvedRosterA = useMemo(
    () => (isPreview ? [] : rosterA),
    [isPreview, rosterA],
  );
  const resolvedRosterB = useMemo(
    () => (isPreview ? [] : rosterB),
    [isPreview, rosterB],
  );

  const [localDraft, setLocalDraft] = useState<OrganizerMatchStatisticsDraft | null>(null);

  useEffect(() => {
    if (!effectiveMatch) {
      return;
    }
    const rosterAIds = resolvedRosterA.map((player) => player.id);
    const rosterBIds = resolvedRosterB.map((player) => player.id);
    const base = getOrganizerMatchStatisticsDraft(effectiveMatch.id, rosterAIds, rosterBIds);
    const isFinished = effectiveMatch.status === "Finished";
    const persistedEvents = context?.events ?? [];
    const persistedStats = context?.playerStats ?? null;
    const playedByPlayerId = buildPlayedByPlayerId(
      rosterAIds,
      rosterBIds,
      persistedStats,
      base,
    );
    const derivedStats = deriveRosterStatsFromEvents(
      persistedEvents.length > 0 ? persistedEvents : base.events,
      rosterAIds,
      rosterBIds,
      playedByPlayerId,
    );
    const events = persistedEvents.length > 0 ? [...persistedEvents] : [...base.events];
    const hydratedDraft: OrganizerMatchStatisticsDraftMutable = {
      ...cloneDraft(base),
      scoreA: isFinished ? (effectiveMatch.scoreA ?? base.scoreA) : base.scoreA,
      scoreB: isFinished ? (effectiveMatch.scoreB ?? base.scoreB) : base.scoreB,
      events,
      statsA: persistedStats ? mapPersistedStatsToRoster(persistedStats, rosterAIds) : derivedStats.statsA,
      statsB: persistedStats ? mapPersistedStatsToRoster(persistedStats, rosterBIds) : derivedStats.statsB,
      mvp: resolvePersistedMvp(persistedStats, rosterAIds, rosterBIds) ?? base.mvp,
      finalized: isFinished ? true : base.finalized,
    };
    if (!isFinished && effectiveTournament) {
      setLocalDraft(
        syncDraftStatsFromEvents(
          hydratedDraft,
          resolvedRosterA,
          resolvedRosterB,
          effectiveTournament.teamA.id,
          effectiveTournament.teamB.id,
        ),
      );
      return;
    }
    setLocalDraft(hydratedDraft);
  }, [context, effectiveMatch, effectiveTournament, resolvedRosterA, resolvedRosterB]);

  if (!isPreview && isLoading) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-12 text-center">
        <Loader2 className="mx-auto h-8 w-8 animate-spin text-muted-foreground" aria-hidden />
        <p className="mt-3 text-sm text-muted-foreground">Carregando detalhes da partida...</p>
      </div>
    );
  }

  if (!isPreview && isError) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-12">
        <FeedbackBox
          variant="error"
          title="Não foi possível carregar a partida"
          description={error ?? undefined}
        />
      </div>
    );
  }

  if (!localDraft || !effectiveMatch || !effectiveTournament) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-12 text-center">
        <h1 className="font-display text-3xl font-bold">Partida não encontrada</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Esta partida não existe ou foi removida.
        </p>
        <Button asChild variant="outline" className="mt-4">
          <Link to="/tournaments">
            <ArrowLeft className="mr-1 h-4 w-4" aria-hidden />
            Voltar aos campeonatos
          </Link>
        </Button>
      </div>
    );
  }

  const readOnly = localDraft.finalized;
  const summary = buildSummary(localDraft, resolvedRosterA, resolvedRosterB);
  const playedPlayerIds = buildPlayedPlayerIds(localDraft);

  const updateStat = (side: Side, playerId: string, patch: Partial<OrganizerPlayerStats>) => {
    if (readOnly) return;
    setLocalDraft((current) => {
      if (!current) return current;
      const next = cloneDraft(current);
      const stats = side === "A" ? next.statsA : next.statsB;
      const currentPlayer = stats[playerId];
      if (!currentPlayer) return current;
      if (patch.played === false) {
        stats[playerId] = { played: false, goals: 0, assists: 0, yellow: 0, red: 0 };
        next.events = next.events.filter(
          (event) =>
            event.playerId !== playerId && event.relatedPlayerId !== playerId,
        );
        if (next.mvp?.side === side && next.mvp.playerId === playerId) {
          next.mvp = null;
        }
      } else {
        stats[playerId] = { ...currentPlayer, ...patch };
      }
      return syncDraftStatsFromEvents(
        next,
        resolvedRosterA,
        resolvedRosterB,
        effectiveTournament.teamA.id,
        effectiveTournament.teamB.id,
      );
    });
  };

  const addEvent = (event: OrganizerMatchEvent) => {
    if (readOnly) return;
    setLocalDraft((current) => {
      if (!current) return current;
      const next = cloneDraft(current);
      next.events = [...next.events, event];
      return syncDraftStatsFromEvents(
        next,
        resolvedRosterA,
        resolvedRosterB,
        effectiveTournament.teamA.id,
        effectiveTournament.teamB.id,
      );
    });
  };

  const removeEvent = (eventId: string) => {
    if (readOnly) return;
    setLocalDraft((current) => {
      if (!current) return current;
      const next = cloneDraft(current);
      next.events = next.events.filter((event) => event.id !== eventId);
      return syncDraftStatsFromEvents(
        next,
        resolvedRosterA,
        resolvedRosterB,
        effectiveTournament.teamA.id,
        effectiveTournament.teamB.id,
      );
    });
  };

  const setMvp = (side: Side, playerId: string, on: boolean) => {
    if (readOnly) return;
    setLocalDraft((current) => {
      if (!current) return current;
      const next = cloneDraft(current);
      next.mvp = on ? ({ side, playerId } satisfies OrganizerMvpSelection) : null;
      return next;
    });
  };

  const handleSaveDraft = () => {
    saveOrganizerMatchStatisticsDraft(effectiveMatch.id, localDraft);
    if (!isPreview) {
      saveDraft(localDraft);
    }
    setFeedback({
      variant: "info",
      title: "Rascunho salvo",
      description: "Salvo nesta sessão. Você pode continuar editando antes de finalizar.",
    });
  };

  const handleFinalize = async () => {
    try {
      if (!isPreview) {
        await finalizeMatch(localDraft);
      } else {
        const finalizedDraft = { ...localDraft, finalized: true };
        saveOrganizerMatchStatisticsDraft(effectiveMatch.id, finalizedDraft);
      }
      setLocalDraft((current) => (current ? { ...current, finalized: true } : current));
      setConfirmOpen(false);
      setFeedback({
        variant: "success",
        title: "Partida finalizada",
        description: "Resultado e estatísticas bloqueados para edição.",
      });
    } catch (finalizeError) {
      const message =
        finalizeError instanceof Error
          ? finalizeError.message
          : "Não foi possível confirmar a finalização da partida. Tente novamente.";
      setFeedback({
        variant: "error",
        title: "Erro ao finalizar",
        description: message,
      });
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 pb-28 sm:px-6 lg:px-8">
      <button
        onClick={() =>
          navigate(
            isPreview
              ? "/tournaments"
              : `/tournaments/${effectiveMatch.tournamentId}`,
          )
        }
        className="mb-3 inline-flex items-center gap-1 text-xs text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="h-3 w-3" aria-hidden /> Voltar ao torneio
      </button>

      <header className="overflow-hidden rounded-xl border border-border bg-card">
        <div className="pitch-stripes h-2 w-full opacity-70" />
        <div className="p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2 text-[11px] uppercase tracking-widest text-muted-foreground">
              <Trophy className="h-3.5 w-3.5" aria-hidden />
              {effectiveTournament.teamA.name} x {effectiveTournament.teamB.name}
              <span className="text-border">·</span>
              <CalendarDays className="h-3.5 w-3.5" aria-hidden />
              {formatMatchDate(effectiveMatch.date)}
              <span className="text-border">·</span>
              <MapPin className="h-3.5 w-3.5" aria-hidden />
              {effectiveMatch.location}
            </div>
            <MatchStatusBadge status={readOnly ? "Finished" : effectiveMatch.status} />
          </div>

          <div className="mt-5 grid grid-cols-[1fr_auto_1fr] items-center gap-4">
            <TeamBlock name={effectiveMatch.teamA} align="right" />
            <Scoreboard scoreA={localDraft.scoreA} scoreB={localDraft.scoreB} />
            <TeamBlock name={effectiveMatch.teamB} align="left" />
          </div>

          {readOnly ? (
            <div className="mt-4 inline-flex items-center gap-2 rounded-md border border-primary/30 bg-primary/10 px-3 py-1.5 text-xs font-medium text-primary">
              <Lock className="h-3.5 w-3.5" aria-hidden />
              Partida finalizada - somente visualização
            </div>
          ) : null}
        </div>
      </header>

      {feedback ? (
        <div className="mt-4">
          <FeedbackBox
            variant={feedback.variant}
            title={feedback.title}
            description={feedback.description}
            onDismiss={() => setFeedback(null)}
          />
        </div>
      ) : null}

      <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_280px]">
        <div className="min-w-0 space-y-6">
          <section className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-sm font-semibold uppercase tracking-wider">
                  Eventos da partida
                </h2>
                <p className="mt-1 text-xs text-muted-foreground">
                  Registre gols e cartões para atualizar automaticamente as estatísticas.
                </p>
              </div>
              {!readOnly ? (
                <Button onClick={() => setEventModalOpen(true)}>
                  <Plus className="mr-1 h-4 w-4" aria-hidden />
                  Adicionar evento
                </Button>
              ) : null}
            </div>
            <MatchEventTimeline
              events={localDraft.events}
              rosterA={resolvedRosterA}
              rosterB={resolvedRosterB}
              readOnly={readOnly}
              onRemove={removeEvent}
            />
          </section>

          <PlayersSection
            side="A"
            teamName={effectiveMatch.teamA}
            roster={resolvedRosterA}
            stats={localDraft.statsA}
            mvp={localDraft.mvp}
            readOnly={readOnly}
            onUpdate={(playerId, patch) => updateStat("A", playerId, patch)}
            onMvp={(playerId, on) => setMvp("A", playerId, on)}
          />
          <PlayersSection
            side="B"
            teamName={effectiveMatch.teamB}
            roster={resolvedRosterB}
            stats={localDraft.statsB}
            mvp={localDraft.mvp}
            readOnly={readOnly}
            onUpdate={(playerId, patch) => updateStat("B", playerId, patch)}
            onMvp={(playerId, on) => setMvp("B", playerId, on)}
          />
        </div>

        <aside className="h-fit space-y-3 lg:sticky lg:top-20">
          <div className="rounded-xl border border-border bg-card p-4">
            <h3 className="font-display text-xs font-semibold uppercase tracking-widest text-muted-foreground">
              Resumo da partida
            </h3>
            <div className="mt-3 flex items-baseline justify-center gap-3 font-display text-3xl font-bold tabular-nums">
              <span>{localDraft.scoreA}</span>
              <span className="text-muted-foreground">-</span>
              <span>{localDraft.scoreB}</span>
            </div>
            <div className="mt-4 space-y-2 text-sm">
              <SummaryRow label="Total de gols" value={summary.goals} />
              <SummaryRow label="Total de assistências" value={summary.assists} />
              <SummaryRow label="Jogadores ativos" value={summary.active} />
              <div className="flex items-center justify-between gap-2 pt-1">
                <span className="text-xs text-muted-foreground">MVP</span>
                {summary.mvpName ? (
                  <span className="inline-flex items-center gap-1 rounded-md border border-warning/40 bg-warning/10 px-2 py-0.5 text-[11px] font-semibold text-warning">
                    <Trophy className="h-3 w-3" aria-hidden />
                    {summary.mvpName}
                  </span>
                ) : (
                  <span className="text-xs text-muted-foreground/70">Não selecionado</span>
                )}
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-dashed border-border bg-card/40 p-4 text-xs text-muted-foreground">
            <div className="mb-1 flex items-center gap-1 font-semibold text-foreground/80">
              <AlertTriangle className="h-3.5 w-3.5 text-warning" aria-hidden />
              Atenção
            </div>
            Ao finalizar, esta partida vira referência para avaliações e estatísticas.
          </div>
        </aside>
      </div>

      {!readOnly ? (
        <FixedActionFooter>
          <div className="text-xs text-muted-foreground">
            <span className="font-semibold text-foreground">{summary.active}</span> jogadores ativos
            <span className="mx-2 text-border">·</span>
            <span className="font-semibold text-foreground">{summary.goals}</span> gols
            <span className="mx-2 text-border">·</span>
            MVP: <span className="font-semibold text-foreground">{summary.mvpName ?? "-"}</span>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" onClick={handleSaveDraft}>
              <Save className="mr-1 h-4 w-4" aria-hidden />
              Salvar rascunho
            </Button>
            <Button onClick={() => setConfirmOpen(true)}>
              <CheckCircle2 className="mr-1 h-4 w-4" aria-hidden />
              Finalizar partida
            </Button>
          </div>
        </FixedActionFooter>
      ) : null}

      {!isPreview && effectiveTournament ? (
        <AddMatchEventModal
          open={eventModalOpen}
          onOpenChange={setEventModalOpen}
          teamA={{
            id: effectiveTournament.teamA.id,
            name: effectiveMatch.teamA,
            players: resolvedRosterA,
          }}
          teamB={{
            id: effectiveTournament.teamB.id,
            name: effectiveMatch.teamB,
            players: resolvedRosterB,
          }}
          playedPlayerIds={playedPlayerIds}
          onSubmit={addEvent}
        />
      ) : null}

      <Dialog open={confirmOpen} onOpenChange={setConfirmOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Finalizar esta partida?</DialogTitle>
            <DialogDescription>
              Após a finalização, o resultado e as estatísticas não poderão ser editados.
            </DialogDescription>
          </DialogHeader>
          <div className="rounded-md border border-border bg-muted/40 p-3 text-sm">
            <div className="flex items-center justify-center gap-3 font-display text-xl font-bold tabular-nums">
              <span className="truncate">{effectiveMatch.teamA}</span>
              <span>{localDraft.scoreA}</span>
              <span className="text-muted-foreground">-</span>
              <span>{localDraft.scoreB}</span>
              <span className="truncate">{effectiveMatch.teamB}</span>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setConfirmOpen(false)} disabled={isFinalizing}>
              Cancelar
            </Button>
            <Button onClick={() => void handleFinalize()} disabled={isFinalizing}>
              {isFinalizing ? (
                <Loader2 className="mr-1 h-4 w-4 animate-spin" aria-hidden />
              ) : (
                <CheckCircle2 className="mr-1 h-4 w-4" aria-hidden />
              )}
              Confirmar e finalizar
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

function TeamBlock({ name, align }: { name: string; align: "left" | "right" }) {
  return (
    <div
      className={cn(
        "flex min-w-0 items-center gap-3",
        align === "right" ? "justify-end text-right" : "justify-start text-left",
      )}
    >
      {align === "left" ? (
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md border border-border bg-background/40">
          <Shield className="h-6 w-6 text-primary" aria-hidden />
        </div>
      ) : null}
      <div className="min-w-0">
        <div className="text-[10px] uppercase tracking-widest text-muted-foreground">
          {align === "right" ? "Mandante" : "Visitante"}
        </div>
        <div className="truncate font-display text-xl font-bold sm:text-2xl">{name}</div>
      </div>
      {align === "right" ? (
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md border border-border bg-background/40">
          <Shield className="h-6 w-6 text-primary" aria-hidden />
        </div>
      ) : null}
    </div>
  );
}

function Scoreboard({ scoreA, scoreB }: { scoreA: number; scoreB: number }) {
  return (
    <div className="flex items-center gap-2 rounded-lg border border-border bg-background/60 px-3 py-2 shadow-inner">
      <ScoreValue value={scoreA} />
      <span className="font-display text-2xl font-bold text-muted-foreground">x</span>
      <ScoreValue value={scoreB} />
    </div>
  );
}

function ScoreValue({ value }: { value: number }) {
  return (
    <span className="flex h-14 w-16 items-center justify-center rounded-md border border-border bg-card font-display text-4xl font-bold tabular-nums text-foreground">
      {value}
    </span>
  );
}

function SummaryRow({ label, value }: { label: string; value: number }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-xs text-muted-foreground">{label}</span>
      <span className="font-mono text-sm font-semibold tabular-nums">{value}</span>
    </div>
  );
}

function buildSummary(
  draft: OrganizerMatchStatisticsDraft,
  rosterA: readonly OrganizerRosterPlayer[],
  rosterB: readonly OrganizerRosterPlayer[],
) {
  const all = [
    ...rosterA.map((player) => ({ side: "A" as const, player, stats: draft.statsA[player.id] })),
    ...rosterB.map((player) => ({ side: "B" as const, player, stats: draft.statsB[player.id] })),
  ];
  const goals = all.reduce((acc, item) => acc + (item.stats?.goals ?? 0), 0);
  const assists = all.reduce((acc, item) => acc + (item.stats?.assists ?? 0), 0);
  const active = all.filter((item) => item.stats?.played).length;
  const mvpName = draft.mvp
    ? (draft.mvp.side === "A" ? rosterA : rosterB).find((player) => player.id === draft.mvp?.playerId)?.name ?? null
    : null;
  return { goals, assists, active, mvpName };
}

function PlayersSection({
  side,
  teamName,
  roster,
  stats,
  mvp,
  readOnly,
  onUpdate,
  onMvp,
}: {
  side: Side;
  teamName: string;
  roster: readonly OrganizerRosterPlayer[];
  stats: Record<string, OrganizerPlayerStats>;
  mvp: OrganizerMvpSelection | null;
  readOnly: boolean;
  onUpdate: (playerId: string, patch: Partial<OrganizerPlayerStats>) => void;
  onMvp: (playerId: string, on: boolean) => void;
}) {
  if (!roster.length) {
    return (
      <section className="rounded-xl border border-dashed border-border bg-card/40 p-10 text-center">
        <Users className="mx-auto h-8 w-8 text-muted-foreground" aria-hidden />
        <p className="mt-2 text-sm text-muted-foreground">Nenhum jogador registrado em {teamName}.</p>
      </section>
    );
  }

  return (
    <section className="overflow-hidden rounded-xl border border-border bg-card">
      <div className="flex items-center justify-between border-b border-border bg-muted/40 px-4 py-2.5">
        <div className="flex items-center gap-2">
          <Shield className="h-4 w-4 text-primary" aria-hidden />
          <h2 className="font-display text-sm font-semibold uppercase tracking-wider">{teamName}</h2>
          <span className="rounded-md bg-background/60 px-1.5 py-0.5 text-[10px] uppercase tracking-widest text-muted-foreground">
            Time {side}
          </span>
        </div>
        <span className="text-[11px] text-muted-foreground">{roster.length} jogadores</span>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-muted/30 text-[10px] uppercase tracking-wider text-muted-foreground">
            <tr>
              <th className="px-3 py-2 text-left font-medium">#</th>
              <th className="px-3 py-2 text-left font-medium">Jogador</th>
              <th className="px-3 py-2 text-left font-medium">Pos</th>
              <th className="px-3 py-2 text-center font-medium">Jogou</th>
              <th className="px-3 py-2 text-center font-medium">G</th>
              <th className="px-3 py-2 text-center font-medium">A</th>
              <th className="px-3 py-2 text-center font-medium">CA</th>
              <th className="px-3 py-2 text-center font-medium">CV</th>
              <th className="px-3 py-2 text-center font-medium">MVP</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {roster.map((player) => {
              const playerStats = stats[player.id] ?? {
                played: true,
                goals: 0,
                assists: 0,
                yellow: 0,
                red: 0,
              };
              const isMvp = mvp?.side === side && mvp.playerId === player.id;
              const rowTone = playerStats.red > 0 ? "bg-destructive/5" : playerStats.goals > 0 ? "bg-primary/5" : "";

              return (
                <tr
                  key={player.id}
                  className={cn(
                    "transition-colors",
                    rowTone,
                    !playerStats.played && "opacity-50",
                    isMvp && "bg-warning/10",
                  )}
                >
                  <td className="px-3 py-1.5 font-mono text-xs text-muted-foreground tabular-nums">
                    {player.number}
                  </td>
                  <td className="px-3 py-1.5 font-medium">{player.name}</td>
                  <td className="px-3 py-1.5">
                    <PositionBadge position={player.position} />
                  </td>
                  <td className="px-3 py-1.5 text-center">
                    <div className="flex justify-center">
                      <Switch
                        checked={playerStats.played}
                        disabled={readOnly}
                        onCheckedChange={(value) => onUpdate(player.id, { played: value })}
                      />
                    </div>
                  </td>
                  <td className="px-2 py-1.5 text-center">
                    <DerivedStatValue value={playerStats.goals} />
                  </td>
                  <td className="px-2 py-1.5 text-center">
                    <DerivedStatValue value={playerStats.assists} />
                  </td>
                  <td className="px-2 py-1.5 text-center">
                    <DerivedStatValue value={playerStats.yellow} />
                  </td>
                  <td className="px-2 py-1.5 text-center">
                    <DerivedStatValue value={playerStats.red} />
                  </td>
                  <td className="px-3 py-1.5 text-center">
                    <button
                      type="button"
                      disabled={readOnly || !playerStats.played}
                      onClick={() => onMvp(player.id, !isMvp)}
                      className={cn(
                        "inline-flex h-7 w-7 items-center justify-center rounded-md border transition-colors",
                        isMvp
                          ? "border-warning/60 bg-warning/20 text-warning"
                          : "border-border text-muted-foreground hover:border-warning/40 hover:text-warning",
                        (readOnly || !playerStats.played) &&
                        "cursor-not-allowed opacity-40 hover:border-border hover:text-muted-foreground",
                      )}
                      title={isMvp ? "Remover MVP" : "Marcar como MVP"}
                    >
                      <Trophy className="h-3.5 w-3.5" aria-hidden />
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}

function DerivedStatValue({ value }: { value: number }) {
  return (
    <span className="inline-flex min-w-8 justify-center font-mono text-xs font-semibold tabular-nums text-foreground/90">
      {value}
    </span>
  );
}

function syncDraftStatsFromEvents(
  draft: OrganizerMatchStatisticsDraftMutable,
  rosterA: readonly OrganizerRosterPlayer[],
  rosterB: readonly OrganizerRosterPlayer[],
  teamAId: string,
  teamBId: string,
): OrganizerMatchStatisticsDraftMutable {
  const playedByPlayerId = Object.fromEntries([
    ...Object.entries(draft.statsA).map(([playerId, stats]) => [playerId, stats.played]),
    ...Object.entries(draft.statsB).map(([playerId, stats]) => [playerId, stats.played]),
  ]);
  const derived = deriveRosterStatsFromEvents(
    draft.events,
    rosterA.map((player) => player.id),
    rosterB.map((player) => player.id),
    playedByPlayerId,
  );
  const derivedScore = deriveScoreFromEvents(draft.events, teamAId, teamBId);
  return {
    ...draft,
    scoreA: derivedScore.scoreA,
    scoreB: derivedScore.scoreB,
    statsA: Object.fromEntries(
      Object.entries(draft.statsA).map(([playerId, stats]) => [
        playerId,
        {
          ...derived.statsA[playerId],
          played: stats.played,
        },
      ]),
    ),
    statsB: Object.fromEntries(
      Object.entries(draft.statsB).map(([playerId, stats]) => [
        playerId,
        {
          ...derived.statsB[playerId],
          played: stats.played,
        },
      ]),
    ),
  };
}

function buildPlayedPlayerIds(draft: OrganizerMatchStatisticsDraft): Set<string> {
  const ids = new Set<string>();
  for (const [playerId, stats] of Object.entries(draft.statsA)) {
    if (stats.played) {
      ids.add(playerId);
    }
  }
  for (const [playerId, stats] of Object.entries(draft.statsB)) {
    if (stats.played) {
      ids.add(playerId);
    }
  }
  return ids;
}

function buildPlayedByPlayerId(
  rosterAIds: readonly string[],
  rosterBIds: readonly string[],
  persistedStats: readonly {
    readonly playerId: string;
    readonly didPlay: boolean;
  }[] | null,
  base: OrganizerMatchStatisticsDraft,
): Record<string, boolean> {
  if (persistedStats) {
    const playedById = new Map(
      persistedStats.map((stat) => [stat.playerId, stat.didPlay]),
    );
    return Object.fromEntries(
      [...rosterAIds, ...rosterBIds].map((playerId) => [
        playerId,
        playedById.get(playerId) ?? false,
      ]),
    );
  }
  return Object.fromEntries([
    ...rosterAIds.map((playerId) => [playerId, base.statsA[playerId]?.played ?? true]),
    ...rosterBIds.map((playerId) => [playerId, base.statsB[playerId]?.played ?? true]),
  ]);
}

function mapPersistedStatsToRoster(
  persistedStats: readonly {
    readonly playerId: string;
    readonly didPlay: boolean;
    readonly goals: number;
    readonly assists: number;
    readonly yellowCards: number;
    readonly redCards: number;
  }[],
  rosterIds: readonly string[],
): Record<string, OrganizerPlayerStats> {
  const statsByPlayerId = new Map(
    persistedStats.map((stat) => [
      stat.playerId,
      {
        played: stat.didPlay,
        goals: stat.goals,
        assists: stat.assists,
        yellow: stat.yellowCards,
        red: stat.redCards,
      },
    ]),
  );
  return Object.fromEntries(
    rosterIds.map((playerId) => [
      playerId,
      statsByPlayerId.get(playerId) ?? {
        played: false,
        goals: 0,
        assists: 0,
        yellow: 0,
        red: 0,
      },
    ]),
  );
}

function resolvePersistedMvp(
  persistedStats: readonly {
    readonly playerId: string;
    readonly isMvp: boolean;
  }[] | null,
  rosterAIds: readonly string[],
  rosterBIds: readonly string[],
): OrganizerMvpSelection | null {
  if (!persistedStats) {
    return null;
  }
  const mvp = persistedStats.find((stat) => stat.isMvp);
  if (!mvp) {
    return null;
  }
  if (rosterAIds.includes(mvp.playerId)) {
    return { side: "A", playerId: mvp.playerId };
  }
  if (rosterBIds.includes(mvp.playerId)) {
    return { side: "B", playerId: mvp.playerId };
  }
  return null;
}
