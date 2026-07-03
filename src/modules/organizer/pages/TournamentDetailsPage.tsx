import { useMemo, useState, type ComponentType } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  CalendarDays,
  CalendarPlus,
  Eye,
  Flag,
  Loader2,
  MapPin,
  Play,
  Plus,
  Trophy,
  Users,
  XCircle,
} from "lucide-react";
import { ApiError } from "@/core/api/errors";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/shared/components/ui/alert-dialog";
import { Button } from "@/shared/components/ui/button";
import { FeedbackBox, type FeedbackVariant } from "@/shared/components/FeedbackBox";
import { formatMatchDate } from "@/shared/utils";
import { CreateMatchDialog } from "@/modules/organizer/components/CreateMatchDialog";
import { ScheduleFixtureDialog } from "@/modules/organizer/components/ScheduleFixtureDialog";
import { FinishTournamentDialog } from "@/modules/organizer/components/FinishTournamentDialog";
import { TournamentParticipatingTeamsSection } from "@/modules/organizer/components/TournamentParticipatingTeamsSection";
import { StandingsTable } from "@/modules/organizer/components/StandingsTable";
import { TournamentRegistrationsSection } from "@/modules/organizer/components/TournamentRegistrationsSection";
import { MatchStatusBadge, TournamentStatusBadge } from "@/modules/organizer/components/OrganizerStatusBadges";
import { useOrganizerTournament } from "@/modules/organizer/hooks/useOrganizerTournament";
import type { OrganizerMatch, Tournament } from "@/modules/organizer/types/organizer.types";
import {
  fetchTournamentHubRankings,
  fetchTournamentHubStandings,
  fetchTournamentPlayerParticipants,
} from "@/modules/tournament-hub/services/tournament-hub.service";
import { tournamentHubKeys } from "@/modules/tournament-hub/queries/tournament-hub.keys";
import {
  computeLeaguePreview,
  formatLeagueFormatLabel,
  formatTournamentTypeLabel,
} from "@/modules/organizer/utils/league-tournament.utils";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/shared/components/ui/tabs";
import { cn } from "@/shared/utils";

function isMatchUnscheduled(match: OrganizerMatch): boolean {
  return (
    match.status === "Scheduled" &&
    !match.date &&
    (!match.location || match.location === "—")
  );
}

type StatProps = {
  readonly icon: ComponentType<{ className?: string }>;
  readonly label: string;
  readonly value: number;
  readonly highlight?: boolean;
};

function Stat({ icon: Icon, label, value, highlight = false }: StatProps) {
  return (
    <div
      className={cn(
        "rounded-lg border p-3",
        highlight
          ? "border-yellow-500/40 bg-yellow-500/10"
          : "border-border bg-background/40",
      )}
    >
      <div
        className={cn(
          "flex items-center gap-2 text-[10px] uppercase tracking-widest",
          highlight ? "text-yellow-700 dark:text-yellow-500" : "text-muted-foreground",
        )}
      >
        <Icon className="h-3.5 w-3.5" aria-hidden />
        {label}
      </div>
      <div
        className={cn(
          "mt-1 font-display text-2xl font-bold tabular-nums",
          highlight && "text-yellow-700 dark:text-yellow-500",
        )}
      >
        {value}
      </div>
    </div>
  );
}

type MatchesSectionProps = {
  readonly title: string;
  readonly subtitle: string;
  readonly matches: readonly OrganizerMatch[];
  readonly mode: "upcoming" | "recent";
  readonly tournament: Tournament;
  readonly onView: (match: OrganizerMatch) => void;
  readonly onFinalize: (match: OrganizerMatch) => void;
  readonly onCancel: (match: OrganizerMatch) => void;
  readonly onSchedule?: (match: OrganizerMatch) => void;
  readonly cancellingMatchId: string | null;
  readonly emptyText: string;
  readonly emphasis?: "attention";
};

function MatchesSection({
  title,
  subtitle,
  matches,
  mode,
  tournament,
  onView,
  onFinalize,
  onCancel,
  onSchedule,
  cancellingMatchId,
  emptyText,
  emphasis,
}: MatchesSectionProps) {
  const isFinishedTournament =
    tournament.status === "Finished" || tournament.status === "Canceled";
  const isAttention = emphasis === "attention";

  return (
    <section className="mt-6">
      <div className="mb-2 flex items-end justify-between">
        <div>
          <h2
            className={cn(
              "font-display text-sm font-semibold uppercase tracking-wider",
              isAttention ? "text-yellow-600 dark:text-yellow-500" : "text-muted-foreground",
            )}
          >
            {title}
          </h2>
          <p className="text-[11px] text-muted-foreground/80">{subtitle}</p>
        </div>
        <span
          className={cn(
            "text-xs tabular-nums",
            isAttention ? "font-semibold text-yellow-600 dark:text-yellow-500" : undefined,
          )}
        >
          {matches.length}
        </span>
      </div>

      {matches.length === 0 ? (
        <div className="rounded-xl border border-dashed border-border bg-card/40 p-6 text-center text-xs text-muted-foreground">
          {emptyText}
        </div>
      ) : (
        <div
          className={cn(
            "overflow-hidden rounded-xl border bg-card",
            isAttention ? "border-yellow-500/40" : "border-border",
          )}
        >
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-muted/50 text-xs uppercase tracking-wider text-muted-foreground">
                <tr>
                  <th className="px-3 py-2.5 text-left font-medium">Equipe A</th>
                  <th className="px-3 py-2.5 text-center font-medium">
                    {mode === "recent" ? "Resultado" : ""}
                  </th>
                  <th className="px-3 py-2.5 text-left font-medium">Equipe B</th>
                  <th className="hidden px-3 py-2.5 text-left font-medium md:table-cell">
                    Local
                  </th>
                  <th className="px-3 py-2.5 text-left font-medium">Data</th>
                  <th className="px-3 py-2.5 text-left font-medium">Status</th>
                  <th className="px-3 py-2.5 text-right font-medium">Ações</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {matches.map((match) => {
                  const canFinalize =
                    tournament.status === "In Progress" && match.status === "Scheduled";
                  const canCancel =
                    !isFinishedTournament && match.status === "Scheduled";
                  const unscheduled = isMatchUnscheduled(match);

                  return (
                    <tr
                      key={match.id}
                      className={cn(
                        "transition-colors hover:bg-accent/40",
                        unscheduled && "bg-yellow-500/5",
                      )}
                    >
                      <td className="px-3 py-2.5 font-medium">{match.teamA}</td>
                      <td className="px-3 py-2.5 text-center">
                        {match.scoreA !== undefined && match.scoreB !== undefined ? (
                          <span className="rounded bg-muted px-1.5 py-0.5 font-mono text-[11px] tabular-nums">
                            {match.scoreA} - {match.scoreB}
                          </span>
                        ) : (
                          <span className="text-xs text-muted-foreground">vs</span>
                        )}
                      </td>
                      <td className="px-3 py-2.5 font-medium">{match.teamB}</td>
                      <td className="hidden px-3 py-2.5 text-xs md:table-cell">
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="h-3 w-3 text-muted-foreground" aria-hidden />
                          {match.location}
                        </span>
                      </td>
                      <td className="px-3 py-2.5 font-mono text-xs tabular-nums">
                        {match.date ? (
                          formatMatchDate(match.date)
                        ) : (
                          <span className="font-medium text-yellow-600 dark:text-yellow-500">
                            Não agendada
                          </span>
                        )}
                      </td>
                      <td className="px-3 py-2.5">
                        <MatchStatusBadge status={match.status} />
                      </td>
                      <td className="px-3 py-2.5 text-right">
                        <div className="inline-flex flex-wrap items-center justify-end gap-1">
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-8 px-2 text-xs"
                            onClick={() => onView(match)}
                          >
                            <Eye className="mr-1 h-3.5 w-3.5" aria-hidden />
                            Ver
                          </Button>
                          {canFinalize ? (
                            <Button
                              variant="ghost"
                              size="sm"
                              className="h-8 px-2 text-xs text-primary"
                              onClick={() => onFinalize(match)}
                            >
                              <Flag className="mr-1 h-3.5 w-3.5" aria-hidden />
                              Finalizar
                            </Button>
                          ) : null}
                          {onSchedule && canCancel ? (
                            <Button
                              variant={unscheduled ? "outline" : "ghost"}
                              size="sm"
                              className={cn(
                                "h-8 px-2 text-xs",
                                unscheduled &&
                                  "border-yellow-500/50 text-yellow-700 hover:bg-yellow-500/10 hover:text-yellow-700 dark:text-yellow-500 dark:hover:text-yellow-500",
                              )}
                              onClick={() => onSchedule(match)}
                            >
                              <CalendarDays className="mr-1 h-3.5 w-3.5" aria-hidden />
                              {unscheduled ? "Agendar" : "Reagendar"}
                            </Button>
                          ) : null}
                          {canCancel ? (
                            <Button
                              variant="ghost"
                              size="sm"
                              className="h-8 px-2 text-xs text-destructive"
                              disabled={cancellingMatchId === match.id}
                              onClick={() => onCancel(match)}
                            >
                              {cancellingMatchId === match.id ? (
                                <Loader2 className="mr-1 h-3.5 w-3.5 animate-spin" aria-hidden />
                              ) : (
                                <XCircle className="mr-1 h-3.5 w-3.5" aria-hidden />
                              )}
                              Cancelar
                            </Button>
                          ) : null}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </section>
  );
}

export function TournamentDetailsPage() {
  const { tournamentId = "" } = useParams();
  const navigate = useNavigate();
  const {
    data,
    isLoading,
    isError,
    error,
    registrations,
    isLoadingRegistrations,
    registrationsError,
    scheduleMatch,
    isSchedulingMatch,
    startTournament,
    isStartingTournament,
    finishTournament,
    isFinishingTournament,
    cancelTournament,
    isCancelingTournament,
    cancelMatch,
    isCancellingMatch,
    cancellingMatchId,
    updateMatchSchedule,
    isUpdatingMatchSchedule,
    approveRegistration,
    rejectRegistration,
    processingRegistrationId,
  } = useOrganizerTournament(tournamentId);
  const [createOpen, setCreateOpen] = useState(false);
  const [scheduleTarget, setScheduleTarget] = useState<OrganizerMatch | null>(null);
  const [finishOpen, setFinishOpen] = useState(false);
  const [cancelTournamentOpen, setCancelTournamentOpen] = useState(false);
  const [cancelTarget, setCancelTarget] = useState<OrganizerMatch | null>(null);
  const [feedback, setFeedback] = useState<{
    variant: FeedbackVariant;
    title: string;
    description?: string;
  } | null>(null);

  const finishPreviewQuery = useQuery({
    queryKey: [...tournamentHubKeys.all, "finish-preview", tournamentId],
    queryFn: async ({ signal }) => {
      const [participants, rankings, standings] = await Promise.all([
        fetchTournamentPlayerParticipants(tournamentId, signal),
        fetchTournamentHubRankings(tournamentId, signal),
        fetchTournamentHubStandings(tournamentId, signal),
      ]);
      return { participants, rankings, standings };
    },
    enabled: finishOpen && Boolean(tournamentId),
    staleTime: 10_000,
  });

  const standingsQuery = useQuery({
    queryKey: tournamentHubKeys.standings(tournamentId),
    queryFn: ({ signal }) => fetchTournamentHubStandings(tournamentId, signal),
    enabled: Boolean(tournamentId),
    staleTime: 30_000,
  });

  const matchGroups = useMemo(() => {
    const list = (data?.matches ?? []).slice().sort((left, right) => {
      const roundLeft = left.roundNumber ?? Number.MAX_SAFE_INTEGER;
      const roundRight = right.roundNumber ?? Number.MAX_SAFE_INTEGER;
      if (roundLeft !== roundRight) {
        return roundLeft - roundRight;
      }
      return (left.date || "").localeCompare(right.date || "");
    });

    const upcoming = list.filter(
      (match) => match.status !== "Finished" && match.status !== "Cancelled",
    );
    const unscheduledMatches = upcoming.filter(isMatchUnscheduled);
    const scheduledUpcoming = upcoming.filter((match) => !isMatchUnscheduled(match));

    return {
      upcoming,
      scheduledUpcoming,
      unscheduledMatches,
      recent: list.filter((match) => match.status === "Finished").reverse(),
      cancelled: list.filter((match) => match.status === "Cancelled"),
      total: list.length,
      unscheduled: unscheduledMatches.length,
    };
  }, [data?.matches]);

  const pendingRegistrations = useMemo(
    () => registrations.filter((registration) => registration.status === "Pending"),
    [registrations],
  );

  const decidedRegistrations = useMemo(
    () => registrations.filter((registration) => registration.status !== "Pending"),
    [registrations],
  );

  if (isLoading) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-12 text-center">
        <Loader2 className="mx-auto h-8 w-8 animate-spin text-muted-foreground" aria-hidden />
        <p className="mt-3 text-sm text-muted-foreground">Carregando campeonato…</p>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-12">
        <FeedbackBox
          variant="error"
          title="Não foi possível carregar o campeonato"
          description={error ?? undefined}
        />
        <Button asChild variant="outline" className="mt-4">
          <Link to="/tournaments">
            <ArrowLeft className="mr-1 h-4 w-4" aria-hidden />
            Voltar aos campeonatos
          </Link>
        </Button>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-12 text-center">
        <h1 className="font-display text-3xl font-bold">Campeonato não encontrado</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Este campeonato não existe ou foi removido.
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

  const { tournament } = data;
  const isUpcoming = tournament.status === "Upcoming";
  const isInProgress = tournament.status === "In Progress";
  const isFinished = tournament.status === "Finished";
  const isCanceled = tournament.status === "Canceled";
  const hasCompetitionStarted = !isUpcoming;
  const isLeague = tournament.type === "LEAGUE";
  const leaguePreview = computeLeaguePreview(tournament.participatingTeams.length);
  const canStart =
    isUpcoming &&
    tournament.participatingTeams.length >= 2 &&
    (isLeague || matchGroups.total >= 1);
  const canCancel = isUpcoming || isInProgress;
  const canManageMatches = !isFinished && !isCanceled;
  const canCreateMatch = canManageMatches && !isLeague && tournament.participatingTeams.length > 0;
  const canScheduleFixtures = canManageMatches && isLeague && matchGroups.total > 0;
  const standingTeams = tournament.participatingTeams.map((team) => team.name);

  const defaultTab =
    isInProgress && matchGroups.unscheduled > 0
      ? "matches"
      : hasCompetitionStarted && (isFinished || (isLeague && isInProgress))
        ? "standings"
        : "matches";

  const unscheduledAlert =
    isInProgress && matchGroups.unscheduled > 0 ? (
      <FeedbackBox
        variant="warning"
        title={
          matchGroups.unscheduled === 1
            ? "Você tem 1 partida sem data definida"
            : `Você tem ${matchGroups.unscheduled} partidas sem data definida`
        }
        description="Defina data e local nos confrontos pendentes para que os times possam se preparar."
      />
    ) : null;

  const registrationsSection =
    !isFinished && !isCanceled ? (
      registrationsError ? (
        <div className={hasCompetitionStarted ? "mt-8" : "mt-6"}>
          <FeedbackBox
            variant="error"
            title="Não foi possível carregar as inscrições"
            description={registrationsError}
          />
        </div>
      ) : isLoadingRegistrations ? (
        <div
          className={`${hasCompetitionStarted ? "mt-8" : "mt-6"} rounded-xl border border-border bg-card/40 p-8 text-center text-xs text-muted-foreground`}
        >
          <Loader2 className="mx-auto h-6 w-6 animate-spin" aria-hidden />
          <p className="mt-2">Carregando inscrições…</p>
        </div>
      ) : (
        <TournamentRegistrationsSection
          pending={pendingRegistrations}
          decided={decidedRegistrations}
          processingRegistrationId={processingRegistrationId}
          onApprove={async (registration) => {
            try {
              await approveRegistration(registration.id);
              notify(
                "success",
                "Inscrição aprovada",
                `${registration.teamName} agora está inscrito neste torneio.`,
              );
            } catch (approveError) {
              notify(
                "error",
                "Não foi possível aprovar a inscrição",
                approveError instanceof ApiError
                  ? approveError.message
                  : "Tente novamente em alguns instantes.",
              );
            }
          }}
          onReject={async (registration) => {
            try {
              await rejectRegistration(registration.id);
              notify(
                "warning",
                "Inscrição rejeitada",
                `O pedido de ${registration.teamName} foi rejeitado.`,
              );
            } catch (rejectError) {
              notify(
                "error",
                "Não foi possível rejeitar a inscrição",
                rejectError instanceof ApiError
                  ? rejectError.message
                  : "Tente novamente em alguns instantes.",
              );
            }
          }}
        />
      )
    ) : null;

  const notify = (variant: FeedbackVariant, title: string, description?: string) => {
    setFeedback({ variant, title, description });
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
      <Link
        to="/tournaments"
        className="mb-3 inline-flex items-center gap-1 text-xs text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="h-3 w-3" aria-hidden /> Todos os campeonatos
      </Link>

      {feedback && (
        <div className="mb-4">
          <FeedbackBox
            variant={feedback.variant}
            title={feedback.title}
            description={feedback.description}
            onDismiss={() => setFeedback(null)}
          />
        </div>
      )}

      <header className="overflow-hidden rounded-xl border border-border bg-card">
        <div className="pitch-stripes h-2 w-full opacity-70" />
        <div className="p-5">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <TournamentStatusBadge status={tournament.status} />
                <span className="rounded-full border border-border bg-muted/50 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
                  {formatTournamentTypeLabel(tournament.type)}
                </span>
                {isLeague ? (
                  <span className="rounded-full border border-border bg-muted/50 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
                    {formatLeagueFormatLabel(tournament.leagueFormat)}
                  </span>
                ) : null}
                <span className="text-[11px] uppercase tracking-widest">
                  <span className="text-muted-foreground">Competição | Criado em </span>
                  {formatMatchDate(tournament.createdAt)}
                </span>
              </div>
              <h1 className="mt-2 font-display text-3xl font-bold leading-tight">{tournament.name}</h1>
              {tournament.city && tournament.state ? (
                <div className="mt-2 flex items-center gap-1.5 text-xs text-muted-foreground">
                  <MapPin className="h-3.5 w-3.5" aria-hidden />
                  {tournament.city}, {tournament.state}
                </div>
              ) : null}
              <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
                {tournament.description || "Nenhuma descrição informada."}
              </p>
              {isFinished && tournament.championTeamName ? (
                <div className="mt-4 inline-flex items-center gap-2 rounded-xl border border-primary/30 bg-primary/10 px-4 py-2">
                  <Trophy className="h-4 w-4 text-primary" aria-hidden />
                  <span className="text-sm font-semibold">
                    Campeão: {tournament.championTeamName}
                  </span>
                </div>
              ) : null}
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <Button asChild variant="outline">
                <Link to={`/tournaments/${tournamentId}/hub`}>
                  <Eye className="mr-1 h-4 w-4" aria-hidden />
                  Ver torneio
                </Link>
              </Button>
              {canStart ? (
                <Button
                  disabled={isStartingTournament}
                  onClick={async () => {
                    try {
                      await startTournament();
                      notify(
                        "success",
                        "Campeonato iniciado",
                        "O torneio está oficialmente em andamento.",
                      );
                    } catch (startError) {
                      notify(
                        "error",
                        "Não foi possível iniciar o campeonato",
                        startError instanceof ApiError
                          ? startError.message
                          : "Tente novamente em alguns instantes.",
                      );
                    }
                  }}
                >
                  {isStartingTournament ? (
                    <Loader2 className="mr-1 h-4 w-4 animate-spin" aria-hidden />
                  ) : (
                    <Play className="mr-1 h-4 w-4" aria-hidden />
                  )}
                  Iniciar campeonato
                </Button>
              ) : null}
              {isInProgress ? (
                <Button onClick={() => setFinishOpen(true)}>
                  <Trophy className="mr-1 h-4 w-4" aria-hidden />
                  Encerrar campeonato
                </Button>
              ) : null}
              {canCreateMatch ? (
                <Button onClick={() => setCreateOpen(true)}>
                  <Plus className="mr-1 h-4 w-4" aria-hidden />
                  Criar partida
                </Button>
              ) : null}
              {canCancel ? (
                <Button
                  variant="outline"
                  className="border-destructive/40 text-destructive hover:bg-destructive/10 hover:text-destructive"
                  onClick={() => setCancelTournamentOpen(true)}
                >
                  <XCircle className="mr-1 h-4 w-4" aria-hidden />
                  Cancelar campeonato
                </Button>
              ) : null}
            </div>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
            <Stat icon={Trophy} label="Partidas" value={matchGroups.total} />
            <Stat icon={Users} label="Equipes" value={tournament.participatingTeams.length} />
            <Stat
              icon={CalendarDays}
              label={isLeague && isUpcoming ? "Rodadas previstas" : "Próximas"}
              value={isLeague && isUpcoming ? leaguePreview.rounds : matchGroups.upcoming.length}
            />
            <Stat
              icon={CalendarDays}
              label={isLeague && isInProgress ? "Sem agendar" : "Finalizadas"}
              value={isLeague && isInProgress ? matchGroups.unscheduled : matchGroups.recent.length}
              highlight={isLeague && isInProgress && matchGroups.unscheduled > 0}
            />
          </div>
          {isLeague && isUpcoming && tournament.participatingTeams.length >= 2 ? (
            <p className="mt-4 text-xs text-muted-foreground">
              Ao iniciar, o sistema gerará automaticamente {leaguePreview.rounds} rodadas e{" "}
              {leaguePreview.matches} partidas com os times aprovados.
            </p>
          ) : null}
        </div>
      </header>

      {unscheduledAlert ? <div className="mt-4">{unscheduledAlert}</div> : null}

      {!hasCompetitionStarted ? (
        <TournamentParticipatingTeamsSection
          tournamentName={tournament.name}
          teams={tournament.participatingTeams}
        />
      ) : null}

      {!hasCompetitionStarted ? registrationsSection : null}

      <section className="mt-6">
        <Tabs defaultValue={defaultTab}>
          <TabsList>
            {hasCompetitionStarted && isLeague ? (
              <>
                <TabsTrigger value="standings">Classificação</TabsTrigger>
                <TabsTrigger value="matches" className="gap-1.5">
                  Partidas
                  {matchGroups.unscheduled > 0 ? (
                    <span className="rounded-full bg-yellow-500/20 px-1.5 py-0.5 text-[10px] font-semibold tabular-nums text-yellow-700 dark:text-yellow-500">
                      {matchGroups.unscheduled}
                    </span>
                  ) : null}
                </TabsTrigger>
              </>
            ) : (
              <>
                <TabsTrigger value="matches" className="gap-1.5">
                  Partidas
                  {matchGroups.unscheduled > 0 ? (
                    <span className="rounded-full bg-yellow-500/20 px-1.5 py-0.5 text-[10px] font-semibold tabular-nums text-yellow-700 dark:text-yellow-500">
                      {matchGroups.unscheduled}
                    </span>
                  ) : null}
                </TabsTrigger>
                <TabsTrigger value="standings">Classificação</TabsTrigger>
              </>
            )}
          </TabsList>

          <TabsContent value="matches" className="mt-4">
      {matchGroups.total === 0 ? (
        <div className="mt-6 rounded-xl border border-dashed border-border bg-card/40 p-12 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
            <CalendarPlus className="h-6 w-6" aria-hidden />
          </div>
          <h3 className="mt-3 font-display text-lg font-semibold">
            {isLeague && isUpcoming
              ? "Nenhuma partida gerada ainda"
              : "Nenhuma partida criada ainda"}
          </h3>
          <p className="mx-auto mt-1 max-w-sm text-sm text-muted-foreground">
            {isLeague && isUpcoming
              ? "Inicie o campeonato para gerar automaticamente o calendário de confrontos."
              : "Agende a primeira partida antes de iniciar o campeonato."}
          </p>
          {canCreateMatch ? (
            <Button className="mt-4" onClick={() => setCreateOpen(true)}>
              <Plus className="mr-1 h-4 w-4" aria-hidden />
              Criar partida
            </Button>
          ) : null}
        </div>
      ) : (
        <>
          {matchGroups.unscheduledMatches.length > 0 ? (
            <MatchesSection
              title="Aguardando agendamento"
              subtitle="Defina data e local para liberar estes confrontos"
              matches={matchGroups.unscheduledMatches}
              mode="upcoming"
              tournament={tournament}
              emphasis="attention"
              onView={(match) => navigate(`/tournaments/${tournamentId}/matches/${match.id}`)}
              onFinalize={(match) => navigate(`/tournaments/${tournamentId}/matches/${match.id}`)}
              onCancel={(match) => setCancelTarget(match)}
              onSchedule={canScheduleFixtures ? (match) => setScheduleTarget(match) : undefined}
              cancellingMatchId={cancellingMatchId}
              emptyText=""
            />
          ) : null}

          <MatchesSection
            title="Próximas partidas"
            subtitle={
              isLeague
                ? matchGroups.unscheduledMatches.length > 0
                  ? "Confrontos já com data e local definidos"
                  : "Confrontos gerados — agende data e local"
                : "Partidas agendadas"
            }
            matches={matchGroups.scheduledUpcoming}
            mode="upcoming"
            tournament={tournament}
            onView={(match) => navigate(`/tournaments/${tournamentId}/matches/${match.id}`)}
            onFinalize={(match) => navigate(`/tournaments/${tournamentId}/matches/${match.id}`)}
            onCancel={(match) => setCancelTarget(match)}
            onSchedule={canScheduleFixtures ? (match) => setScheduleTarget(match) : undefined}
            cancellingMatchId={cancellingMatchId}
            emptyText={
              matchGroups.unscheduledMatches.length > 0
                ? "Nenhuma partida agendada ainda — comece pelos confrontos pendentes acima."
                : "Nenhuma partida agendada."
            }
          />

          <MatchesSection
            title="Partidas recentes"
            subtitle="Partidas finalizadas"
            matches={matchGroups.recent}
            mode="recent"
            tournament={tournament}
            onView={(match) => navigate(`/tournaments/${tournamentId}/matches/${match.id}`)}
            onFinalize={(match) => navigate(`/tournaments/${tournamentId}/matches/${match.id}`)}
            onCancel={(match) => setCancelTarget(match)}
            cancellingMatchId={cancellingMatchId}
            emptyText="Nenhuma partida foi disputada ainda."
          />

          {matchGroups.cancelled.length > 0 ? (
            <MatchesSection
              title="Partidas canceladas"
              subtitle="Partidas removidas da competição"
              matches={matchGroups.cancelled}
              mode="upcoming"
              tournament={tournament}
              onView={(match) => navigate(`/tournaments/${tournamentId}/matches/${match.id}`)}
              onFinalize={(match) => navigate(`/tournaments/${tournamentId}/matches/${match.id}`)}
              onCancel={(match) => setCancelTarget(match)}
              cancellingMatchId={cancellingMatchId}
              emptyText=""
            />
          ) : null}
        </>
      )}
          </TabsContent>

          <TabsContent value="standings" className="mt-4">
            <StandingsTable rows={standingsQuery.data} teams={standingTeams} matches={data.matches} />
          </TabsContent>
        </Tabs>
      </section>

      {hasCompetitionStarted ? registrationsSection : null}

      <CreateMatchDialog
        open={createOpen}
        onOpenChange={setCreateOpen}
        tournaments={[tournament]}
        defaultTournamentId={tournament.id}
        onCreate={scheduleMatch}
        isSubmitting={isSchedulingMatch}
        onCreated={() => notify("success", "Partida criada", "A partida foi agendada com sucesso.")}
      />

      <ScheduleFixtureDialog
        open={scheduleTarget != null}
        onOpenChange={(open) => !open && setScheduleTarget(null)}
        match={scheduleTarget}
        tournamentId={tournamentId}
        isSubmitting={isUpdatingMatchSchedule}
        onSchedule={async (input) => {
          await updateMatchSchedule(input);
          notify("success", "Partida agendada", "Data e local atualizados com sucesso.");
        }}
      />

      <FinishTournamentDialog
        open={finishOpen}
        onOpenChange={setFinishOpen}
        tournamentName={tournament.name}
        isLeague={isLeague}
        teams={tournament.participatingTeams}
        standings={finishPreviewQuery.data?.standings ?? standingsQuery.data}
        participants={finishPreviewQuery.data?.participants ?? []}
        topScorer={finishPreviewQuery.data?.rankings.scorers[0] ?? null}
        topAssist={finishPreviewQuery.data?.rankings.assists[0] ?? null}
        isLoadingPreview={finishPreviewQuery.isLoading}
        isSubmitting={isFinishingTournament}
        onConfirm={async ({ championTeamId, bestPlayerId }) => {
          try {
            await finishTournament({ tournamentId, championTeamId, bestPlayerId });
            notify(
              "success",
              "Campeonato encerrado",
              "O campeão e as premiações foram registrados com sucesso.",
            );
          } catch (finishError) {
            notify(
              "error",
              "Não foi possível encerrar o campeonato",
              finishError instanceof ApiError
                ? finishError.message
                : "Tente novamente em alguns instantes.",
            );
            throw finishError;
          }
        }}
      />

      <AlertDialog open={cancelTournamentOpen} onOpenChange={setCancelTournamentOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Cancelar campeonato?</AlertDialogTitle>
            <AlertDialogDescription>
              O campeonato <span className="font-medium text-foreground">{tournament.name}</span>{" "}
              será encerrado sem campeão. Partidas agendadas pendentes serão canceladas e não será
              possível reativar o torneio.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={isCancelingTournament}>Voltar</AlertDialogCancel>
            <AlertDialogAction
              disabled={isCancelingTournament}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              onClick={async (event) => {
                event.preventDefault();
                try {
                  await cancelTournament();
                  setCancelTournamentOpen(false);
                  notify(
                    "warning",
                    "Campeonato cancelado",
                    "O torneio foi encerrado e as partidas pendentes foram canceladas.",
                  );
                } catch (cancelError) {
                  notify(
                    "error",
                    "Não foi possível cancelar o campeonato",
                    cancelError instanceof ApiError
                      ? cancelError.message
                      : "Tente novamente em alguns instantes.",
                  );
                }
              }}
            >
              {isCancelingTournament ? "Cancelando…" : "Confirmar cancelamento"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <AlertDialog open={cancelTarget != null} onOpenChange={(open) => !open && setCancelTarget(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Cancelar partida?</AlertDialogTitle>
            <AlertDialogDescription>
              {cancelTarget
                ? `A partida ${cancelTarget.teamA} x ${cancelTarget.teamB} será cancelada e não afetará rankings nem estatísticas.`
                : null}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={isCancellingMatch}>Voltar</AlertDialogCancel>
            <AlertDialogAction
              disabled={isCancellingMatch || !cancelTarget}
              onClick={async (event) => {
                event.preventDefault();
                if (!cancelTarget) return;
                try {
                  await cancelMatch(cancelTarget.id);
                  notify("success", "Partida cancelada", "A partida foi removida da competição.");
                  setCancelTarget(null);
                } catch (cancelError) {
                  notify(
                    "error",
                    "Não foi possível cancelar a partida",
                    cancelError instanceof ApiError
                      ? cancelError.message
                      : "Tente novamente em alguns instantes.",
                  );
                }
              }}
            >
              {isCancellingMatch ? "Cancelando…" : "Confirmar cancelamento"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
