import { useMemo, useState, type ComponentType } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  CalendarDays,
  CalendarPlus,
  Eye,
  Loader2,
  MapPin,
  Pencil,
  Plus,
  Trophy,
  Users,
} from "lucide-react";
import { ApiError } from "@/core/api/errors";
import { Button } from "@/shared/components/ui/button";
import { FeedbackBox, type FeedbackVariant } from "@/shared/components/FeedbackBox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/components/ui/select";
import { formatMatchDate } from "@/shared/utils";
import { CreateMatchDialog } from "@/modules/organizer/components/CreateMatchDialog";
import { TournamentParticipatingTeamsSection } from "@/modules/organizer/components/TournamentParticipatingTeamsSection";
import { TournamentRegistrationsSection } from "@/modules/organizer/components/TournamentRegistrationsSection";
import {
  getMatchStatusLabel,
  MatchStatusBadge,
  TournamentStatusBadge,
} from "@/modules/organizer/components/OrganizerStatusBadges";
import { useOrganizerTournament } from "@/modules/organizer/hooks/useOrganizerTournament";
import type { MatchStatus, OrganizerMatch } from "@/modules/organizer/types/organizer.types";

const statusOptions: readonly MatchStatus[] = ["Scheduled", "Live", "Finished", "Postponed"];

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
  readonly onStatusChange: (match: OrganizerMatch, status: MatchStatus) => void;
  readonly onView: (match: OrganizerMatch) => void;
  readonly emptyText: string;
};

function MatchesSection({
  title,
  subtitle,
  matches,
  mode,
  onStatusChange,
  onView,
  emptyText,
}: MatchesSectionProps) {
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
                {matches.map((match) => (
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
                    <td className="px-3 py-2.5 font-mono text-xs tabular-nums">{formatMatchDate(match.date)}</td>
                    <td className="px-3 py-2.5">
                      <MatchStatusBadge status={match.status} />
                    </td>
                    <td className="px-3 py-2.5 text-right">
                      <div className="inline-flex items-center justify-end gap-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-8 px-2 text-xs"
                          onClick={() => onView(match)}
                        >
                          <Eye className="mr-1 h-3.5 w-3.5" aria-hidden />
                          Ver
                        </Button>
                        <Select
                          value={match.status}
                          onValueChange={(value) => onStatusChange(match, value as MatchStatus)}
                        >
                          <SelectTrigger className="h-8 w-[130px] text-xs">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {statusOptions.map((status) => (
                              <SelectItem key={status} value={status} className="text-xs">
                                {getMatchStatusLabel(status)}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </td>
                  </tr>
                ))}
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
    updateMatchStatus,
    approveRegistration,
    rejectRegistration,
    processingRegistrationId,
  } = useOrganizerTournament(tournamentId);
  const [createOpen, setCreateOpen] = useState(false);
  const [feedback, setFeedback] = useState<{
    variant: FeedbackVariant;
    title: string;
    description?: string;
  } | null>(null);

  const matchGroups = useMemo(() => {
    const list = (data?.matches ?? []).slice().sort((a, b) => a.date.localeCompare(b.date));

    return {
      upcoming: list.filter((match) => match.status !== "Finished"),
      recent: list.filter((match) => match.status === "Finished").reverse(),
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
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <Button asChild variant="outline">
                <Link to={`/tournaments/${tournamentId}/hub`}>
                  <Eye className="mr-1 h-4 w-4" aria-hidden />
                  Ver torneio
                </Link>
              </Button>
              <Button
                variant="outline"
                onClick={() =>
                  notify(
                    "info",
                    "Edição em breve",
                    "As configurações do campeonato poderão ser editadas em uma versão futura.",
                  )
                }
              >
                <Pencil className="mr-1 h-4 w-4" aria-hidden />
                Editar campeonato
              </Button>
              <Button onClick={() => setCreateOpen(true)}>
                <Plus className="mr-1 h-4 w-4" aria-hidden />
                Criar partida
              </Button>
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

      {registrationsError ? (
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
            } catch (error) {
              notify(
                "error",
                "Não foi possível aprovar a inscrição",
                error instanceof ApiError ? error.message : "Tente novamente em alguns instantes.",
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
            } catch (error) {
              notify(
                "error",
                "Não foi possível rejeitar a inscrição",
                error instanceof ApiError ? error.message : "Tente novamente em alguns instantes.",
              );
            }
          }}
        />
      )}

      {matchGroups.total === 0 ? (
        <div className="mt-6 rounded-xl border border-dashed border-border bg-card/40 p-12 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
            <CalendarPlus className="h-6 w-6" aria-hidden />
          </div>
          <h3 className="mt-3 font-display text-lg font-semibold">Nenhuma partida criada ainda</h3>
          <p className="mx-auto mt-1 max-w-sm text-sm text-muted-foreground">
            Comece o campeonato agendando a primeira partida.
          </p>
          <Button className="mt-4" onClick={() => setCreateOpen(true)}>
            <Plus className="mr-1 h-4 w-4" aria-hidden />
            Criar partida
          </Button>
        </div>
      ) : (
        <>
          <MatchesSection
            title="Próximas partidas"
            subtitle="Partidas agendadas, ao vivo e adiadas"
            matches={matchGroups.upcoming}
            mode="upcoming"
            onStatusChange={(match, status) => {
              updateMatchStatus(match.id, status);
              notify("success", "Status da partida atualizado", "O registro foi atualizado com sucesso.");
            }}
            onView={(match) => navigate(`/tournaments/${tournamentId}/matches/${match.id}`)}
            emptyText="Nenhuma partida próxima agendada."
          />

          <MatchesSection
            title="Partidas recentes"
            subtitle="Partidas finalizadas mais recentes"
            matches={matchGroups.recent}
            mode="recent"
            onStatusChange={(match, status) => {
              updateMatchStatus(match.id, status);
              notify("success", "Status da partida atualizado", "O registro foi atualizado com sucesso.");
            }}
            onView={(match) => navigate(`/tournaments/${tournamentId}/matches/${match.id}`)}
            emptyText="Nenhuma partida foi disputada ainda."
          />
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
    </div>
  );
}
