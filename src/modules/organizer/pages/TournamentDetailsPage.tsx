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
import { FinishTournamentDialog } from "@/modules/organizer/components/FinishTournamentDialog";
import { TournamentParticipatingTeamsSection } from "@/modules/organizer/components/TournamentParticipatingTeamsSection";
import { TournamentRegistrationsSection } from "@/modules/organizer/components/TournamentRegistrationsSection";
import { MatchStatusBadge, TournamentStatusBadge } from "@/modules/organizer/components/OrganizerStatusBadges";
import { useOrganizerTournament } from "@/modules/organizer/hooks/useOrganizerTournament";
import type { OrganizerMatch, Tournament } from "@/modules/organizer/types/organizer.types";
import {
  fetchTournamentHubRankings,
  fetchTournamentPlayerParticipants,
} from "@/modules/tournament-hub/services/tournament-hub.service";
import { tournamentHubKeys } from "@/modules/tournament-hub/queries/tournament-hub.keys";

type StatProps = {
  readonly icon: ComponentType<{ className?: string }>;
  readonly label: string;
  readonly value: number;
};

function Stat({ icon: Icon, label, value }: StatProps) {
  return (
    <div className="rounded-lg border border-border bg-background/40 p-3">
      <div className="flex items-center gap-2 text-[10px] uppercase tracking-widest text-muted-foreground">
        <Icon className="h-3.5 w-3.5" aria-hidden />
        {label}
      </div>
      <div className="mt-1 font-display text-2xl font-bold tabular-nums">{value}</div>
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
  readonly cancellingMatchId: string | null;
  readonly emptyText: string;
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
  cancellingMatchId,
  emptyText,
}: MatchesSectionProps) {
  const isFinishedTournament =
    tournament.status === "Finished" || tournament.status === "Canceled";

  return (
    <section className="mt-6">
      <div className="mb-2 flex items-end justify-between">
        <div>
          <h2 className="font-display text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            {title}
          </h2>
          <p className="text-[11px] text-muted-foreground/80">{subtitle}</p>
        </div>
        <span className="text-xs">{matches.length}</span>
      </div>

      {matches.length === 0 ? (
        <div className="rounded-xl border border-dashed border-border bg-card/40 p-6 text-center text-xs text-muted-foreground">
          {emptyText}
        </div>
      ) : (
        <div className="overflow-hidden rounded-xl border border-border bg-card">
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

                  return (
                    <tr key={match.id} className="transition-colors hover:bg-accent/40">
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
                        {match.date ? formatMatchDate(match.date) : "A definir"}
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
    approveRegistration,
    rejectRegistration,
    processingRegistrationId,
  } = useOrganizerTournament(tournamentId);
  const [createOpen, setCreateOpen] = useState(false);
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
      const [participants, rankings] = await Promise.all([
        fetchTournamentPlayerParticipants(tournamentId, signal),
        fetchTournamentHubRankings(tournamentId, signal),
      ]);
      return { participants, rankings };
    },
    enabled: finishOpen && Boolean(tournamentId),
    staleTime: 10_000,
  });

  const matchGroups = useMemo(() => {
    const list = (data?.matches ?? []).slice().sort((a, b) => a.date.localeCompare(b.date));

    return {
      upcoming: list.filter(
        (match) => match.status !== "Finished" && match.status !== "Cancelled",
      ),
      recent: list.filter((match) => match.status === "Finished").reverse(),
      cancelled: list.filter((match) => match.status === "Cancelled"),
      total: list.length,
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
  const canStart =
    isUpcoming &&
    tournament.participatingTeams.length >= 2 &&
    matchGroups.total >= 1;
  const canCancel = isUpcoming || isInProgress;
  const canManageMatches = !isFinished && !isCanceled;
  const canCreateMatch = canManageMatches && tournament.participatingTeams.length > 0;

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
            <Stat icon={CalendarDays} label="Próximas" value={matchGroups.upcoming.length} />
            <Stat icon={CalendarDays} label="Finalizadas" value={matchGroups.recent.length} />
          </div>
        </div>
      </header>

      <TournamentParticipatingTeamsSection
        tournamentName={tournament.name}
        teams={tournament.participatingTeams}
      />

      {!isFinished && !isCanceled ? (
        registrationsError ? (
          <div className="mt-6">
            <FeedbackBox
              variant="error"
              title="Não foi possível carregar as inscrições"
              description={registrationsError}
            />
          </div>
        ) : isLoadingRegistrations ? (
          <div className="mt-6 rounded-xl border border-border bg-card/40 p-8 text-center text-xs text-muted-foreground">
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
      ) : null}

      {matchGroups.total === 0 ? (
        <div className="mt-6 rounded-xl border border-dashed border-border bg-card/40 p-12 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
            <CalendarPlus className="h-6 w-6" aria-hidden />
          </div>
          <h3 className="mt-3 font-display text-lg font-semibold">Nenhuma partida criada ainda</h3>
          <p className="mx-auto mt-1 max-w-sm text-sm text-muted-foreground">
            Agende a primeira partida antes de iniciar o campeonato.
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
          <MatchesSection
            title="Próximas partidas"
            subtitle="Partidas agendadas"
            matches={matchGroups.upcoming}
            mode="upcoming"
            tournament={tournament}
            onView={(match) => navigate(`/tournaments/${tournamentId}/matches/${match.id}`)}
            onFinalize={(match) => navigate(`/tournaments/${tournamentId}/matches/${match.id}`)}
            onCancel={(match) => setCancelTarget(match)}
            cancellingMatchId={cancellingMatchId}
            emptyText="Nenhuma partida agendada."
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

      <CreateMatchDialog
        open={createOpen}
        onOpenChange={setCreateOpen}
        tournaments={[tournament]}
        defaultTournamentId={tournament.id}
        onCreate={scheduleMatch}
        isSubmitting={isSchedulingMatch}
        onCreated={() => notify("success", "Partida criada", "A partida foi agendada com sucesso.")}
      />

      <FinishTournamentDialog
        open={finishOpen}
        onOpenChange={setFinishOpen}
        tournamentName={tournament.name}
        teams={tournament.participatingTeams}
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
