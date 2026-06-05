import { useMemo, useState, type ComponentType, type ReactNode } from "react";
import { Link } from "react-router-dom";
import {
  Activity,
  ArrowRight,
  CalendarDays,
  History,
  MapPin,
  Plus,
  Trophy,
  Users,
} from "lucide-react";
import { Button } from "@/shared/components/ui/button";
import { FeedbackBox, type FeedbackVariant } from "@/shared/components/FeedbackBox";
import { formatMatchDate } from "@/shared/utils";
import { DashboardShell } from "@/modules/dashboard/DashboardShell";
import { CreateMatchDialog } from "@/modules/organizer/components/CreateMatchDialog";
import { MockValue } from "@/modules/organizer/components/MockValue";
import {
  MatchStatusBadge,
  TournamentStatusBadge,
} from "@/modules/organizer/components/OrganizerStatusBadges";
import { useOrganizerDashboard } from "@/modules/organizer/hooks/useOrganizerDashboard";
import type { OrganizerMatch } from "@/modules/organizer/types/organizer.types";

/** Placeholder até a API expor contagem de equipes do torneio ativo. */
const MOCK_ACTIVE_TEAM_COUNT = 8;

/** Placeholder até a API expor partidas por torneio na listagem. */
const MOCK_TOURNAMENT_MATCHES_LABEL = "- partidas";

type SectionHeaderProps = {
  readonly icon: ComponentType<{ className?: string }>;
  readonly title: string;
  readonly count?: number;
  readonly action?: ReactNode;
};

function SectionHeader({ icon: Icon, title, count, action }: SectionHeaderProps) {
  return (
    <div className="mb-2 flex items-center gap-2">
      <Icon className="h-4 w-4 text-primary" aria-hidden />
      <h2 className="font-display text-sm font-semibold uppercase tracking-wider text-muted-foreground">
        {title}
      </h2>
      {count !== undefined && (
        <span className="rounded-full bg-accent px-2 py-0.5 text-[10px] font-semibold tabular-nums">
          {count}
        </span>
      )}
      {action && <div className="ml-auto">{action}</div>}
    </div>
  );
}

type FeaturedStatProps = {
  readonly icon: ComponentType<{ className?: string }>;
  readonly label: string;
  readonly value: number;
  readonly isMock?: boolean;
};

function FeaturedStat({ icon: Icon, label, value, isMock = false }: FeaturedStatProps) {
  return (
    <div className="rounded-lg border border-border bg-background/40 p-3">
      <div className="flex items-center gap-2 text-[10px] uppercase tracking-widest text-muted-foreground">
        <Icon className="h-3.5 w-3.5" aria-hidden />
        {label}
      </div>
      <div className="mt-1 font-display text-2xl font-bold tabular-nums">
        {isMock ? <MockValue>{value}</MockValue> : value}
      </div>
    </div>
  );
}

type MatchesListProps = {
  readonly matches: readonly OrganizerMatch[];
  readonly emptyLabel: string;
  readonly showScore?: boolean;
};

function MatchesList({ matches, emptyLabel, showScore }: MatchesListProps) {
  if (matches.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-border bg-card/50 p-6 text-center text-xs text-muted-foreground">
        {emptyLabel}
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-xl border border-border bg-card">
      <ul className="divide-y divide-border">
        {matches.map((match) => (
          <li
            key={match.id}
            className="flex items-center gap-3 px-3 py-2.5 text-sm transition-colors hover:bg-accent/40"
          >
            <div className="font-mono text-[11px] tabular-nums text-muted-foreground">
              {formatMatchDate(match.date)}
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2 truncate font-medium">
                <span className="truncate">{match.teamA}</span>
                {showScore && match.scoreA !== undefined && match.scoreB !== undefined ? (
                  <span className="rounded bg-muted px-1.5 py-0.5 font-mono text-[11px] tabular-nums">
                    {match.scoreA} - {match.scoreB}
                  </span>
                ) : (
                  <span className="text-xs text-muted-foreground">x</span>
                )}
                <span className="truncate">{match.teamB}</span>
              </div>
              <div className="mt-0.5 inline-flex items-center gap-1 text-[11px] text-muted-foreground">
                <MapPin className="h-3 w-3 shrink-0" aria-hidden />
                {match.location}
              </div>
            </div>
            <MatchStatusBadge status={match.status} />
          </li>
        ))}
      </ul>
    </div>
  );
}

export function OrganizerDashboard() {
  const {
    organizer,
    tournaments,
    activeTournament,
    upcomingMatches,
    recentMatches,
    isLoading,
    error,
    scheduleMatch,
    isSchedulingMatch,
  } = useOrganizerDashboard();
  const [createOpen, setCreateOpen] = useState(false);
  const [feedback, setFeedback] = useState<{
    variant: FeedbackVariant;
    title: string;
    description?: string;
  } | null>(null);

  const upcoming = useMemo(() => upcomingMatches, [upcomingMatches]);
  const recent = useMemo(() => recentMatches, [recentMatches]);
  const totalMatches = upcoming.length + recent.length;

  if (isLoading) {
    return (
      <DashboardShell>
        <div className="rounded-xl border border-border bg-card p-6 text-sm text-muted-foreground">
          Carregando dashboard...
        </div>
      </DashboardShell>
    );
  }

  if (error || !organizer) {
    return (
      <DashboardShell>
        <div className="rounded-xl border border-destructive/30 bg-destructive/5 p-6 text-sm text-destructive">
          {error ?? "Nao foi possivel carregar o dashboard."}
        </div>
      </DashboardShell>
    );
  }

  return (
    <DashboardShell>
      <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-widest text-muted-foreground">
            Painel do Organizer
          </p>
          <h1 className="font-display text-3xl font-bold">{organizer.name}</h1>
        </div>
        <Button onClick={() => setCreateOpen(true)}>
          <Plus className="mr-1 h-4 w-4" aria-hidden />
          Criar partida
        </Button>
      </div>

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

      <SectionHeader icon={Trophy} title="Torneio ativo" />
      {activeTournament ? (
        <div className="overflow-hidden rounded-xl border border-primary/30 bg-card">
          <div className="pitch-stripes h-2 w-full opacity-70" />
          <div className="p-5">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <TournamentStatusBadge status={activeTournament.status} />
                  <span className="text-[11px] uppercase tracking-widest">
                    <span className="text-muted-foreground">Criado em </span>
                    {formatMatchDate(activeTournament.createdAt)}
                  </span>
                </div>
                <h2 className="mt-2 font-display text-2xl font-bold">{activeTournament.name}</h2>
                {activeTournament.city && activeTournament.state ? (
                  <div className="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
                    <MapPin className="h-3.5 w-3.5" aria-hidden />
                    {activeTournament.city}, {activeTournament.state}
                  </div>
                ) : null}
                <p className="mt-1 max-w-2xl text-sm text-muted-foreground">
                  {activeTournament.description}
                </p>
              </div>
              <Button asChild variant="outline" size="sm">
                <Link to={`/tournaments/${activeTournament.id}`}>
                  Gerir torneio <ArrowRight className="ml-1 h-3.5 w-3.5" aria-hidden />
                </Link>
              </Button>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
              <FeaturedStat icon={Trophy} label="Partidas" value={totalMatches} />
              <FeaturedStat
                icon={Users}
                label="Equipes"
                value={MOCK_ACTIVE_TEAM_COUNT}
                isMock
              />
              <FeaturedStat icon={CalendarDays} label="Proximas" value={upcoming.length} />
              <FeaturedStat icon={History} label="Disputadas" value={recent.length} />
            </div>
          </div>
        </div>
      ) : (
        <div className="rounded-xl border border-dashed border-border bg-card/50 p-8 text-center">
          <p className="text-sm text-muted-foreground">
            Nenhum torneio esta em andamento no momento.
          </p>
          <Button asChild variant="outline" size="sm" className="mt-3">
            <Link to="/tournaments">Ir para torneios</Link>
          </Button>
        </div>
      )}

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
        <section>
          <SectionHeader icon={CalendarDays} title="Proximas partidas" count={upcoming.length} />
          <MatchesList matches={upcoming} emptyLabel="Nenhuma partida futura agendada." />
        </section>

        <section>
          <SectionHeader icon={Activity} title="Partidas recentes" count={recent.length} />
          <MatchesList matches={recent} emptyLabel="Nenhuma partida recente." showScore />
        </section>
      </div>

      <CreateMatchDialog
        open={createOpen}
        onOpenChange={setCreateOpen}
        tournaments={tournaments}
        defaultTournamentId={activeTournament?.id}
        onCreate={scheduleMatch}
        isSubmitting={isSchedulingMatch}
        onCreated={() =>
          setFeedback({
            variant: "success",
            title: "Partida criada",
            description: "A partida foi agendada com sucesso.",
          })
        }
      />

      <div className="mt-6">
        <SectionHeader
          icon={Trophy}
          title="Todos os torneios"
          count={tournaments.length}
          action={
            <Link
              to="/tournaments"
              className="inline-flex items-center gap-1 text-[11px] font-medium text-primary hover:underline"
            >
              Gerir todos <ArrowRight className="h-3 w-3" aria-hidden />
            </Link>
          }
        />
        <div className="overflow-hidden rounded-xl border border-border bg-card">
          <ul className="divide-y divide-border">
            {tournaments.slice(0, 4).map((tournament) => (
              <li
                key={tournament.id}
                className="flex items-center gap-3 px-4 py-2.5 text-sm transition-colors hover:bg-accent/40"
              >
                <Trophy className="h-4 w-4 text-muted-foreground" aria-hidden />
                <Link
                  to={`/tournaments/${tournament.id}`}
                  className="min-w-0 flex-1 truncate font-medium hover:underline"
                >
                  {tournament.name}
                </Link>
                <span className="hidden text-xs sm:inline">
                  <MockValue>{MOCK_TOURNAMENT_MATCHES_LABEL}</MockValue>
                </span>
                <TournamentStatusBadge status={tournament.status} />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </DashboardShell>
  );
}
