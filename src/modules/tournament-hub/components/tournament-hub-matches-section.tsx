import { CalendarDays, MapPin, Trophy } from "lucide-react";
import { Link } from "react-router-dom";
import { TeamCrest } from "@/components/TeamCrest";
import { EntityLink } from "@/shared/components/navigation/entity-link";
import { MatchStatusBadge } from "@/modules/organizer/components/OrganizerStatusBadges";
import { TournamentHubEmptyState } from "@/modules/tournament-hub/components/tournament-hub-empty-state";
import { TournamentHubSectionHeader } from "@/modules/tournament-hub/components/tournament-hub-section-header";
import type { TeamBrandingColors } from "@/modules/team/lib/team-branding";
import type { TournamentHubMatch } from "@/modules/tournament-hub/types/tournament-hub.types";
import { entityPaths } from "@/shared/navigation/entity-paths";
import { formatMatchDate } from "@/shared/utils";
import { cn } from "@/shared/utils";

function shortOf(team: string): string {
  return team
    .replace(/[^A-Za-zÀ-ÿ ]/g, "")
    .split(/\s+/)
    .filter(Boolean)
    .map((word) => word[0])
    .slice(0, 3)
    .join("")
    .toUpperCase();
}

type TeamRowProps = {
  readonly teamId: string;
  readonly name: string;
  readonly branding?: TeamBrandingColors;
  readonly dim: boolean;
  readonly align: "left" | "right";
};

function TeamRow({ teamId, name, branding, dim, align }: TeamRowProps) {
  return (
    <div className={cn("flex min-w-0 items-center gap-2", align === "right" && "flex-row-reverse")}>
      <TeamCrest short={shortOf(name)} size="sm" branding={branding} />
      <EntityLink
        to={entityPaths.team(teamId)}
        className={cn("truncate text-sm font-semibold", dim && "text-muted-foreground")}
        onClick={(event) => event.stopPropagation()}
      >
        {name}
      </EntityLink>
    </div>
  );
}

type RecentMatchCardProps = {
  readonly match: TournamentHubMatch;
};

function RecentMatchCard({ match }: RecentMatchCardProps) {
  const winsA = (match.scoreA ?? 0) > (match.scoreB ?? 0);
  const winsB = (match.scoreB ?? 0) > (match.scoreA ?? 0);

  return (
    <Link
      to={entityPaths.match(match.id)}
      className="group relative block overflow-hidden rounded-2xl border border-border bg-card p-4 transition-all hover:-translate-y-0.5 hover:border-primary/30"
    >
      <div className="absolute right-0 top-0 h-24 w-24 rounded-full bg-primary/10 opacity-0 blur-3xl transition-opacity group-hover:opacity-100" />
      <div className="relative">
        <div className="flex items-center justify-between text-[10px] uppercase tracking-widest text-muted-foreground">
          <span>{formatMatchDate(match.date)}</span>
          <MatchStatusBadge status={match.status} />
        </div>
        <div className="mt-3 grid grid-cols-[1fr_auto_1fr] items-center gap-3">
          <TeamRow
            teamId={match.teamAId}
            name={match.teamA}
            branding={match.teamABranding}
            dim={winsB}
            align="left"
          />
          <div className="font-mono text-2xl font-extrabold tabular-nums">
            <span className={winsA ? "text-primary" : "text-foreground/70"}>{match.scoreA}</span>
            <span className="mx-1 text-muted-foreground">×</span>
            <span className={winsB ? "text-primary" : "text-foreground/70"}>{match.scoreB}</span>
          </div>
          <TeamRow
            teamId={match.teamBId}
            name={match.teamB}
            branding={match.teamBBranding}
            dim={winsA}
            align="right"
          />
        </div>
        <p className="mt-3 truncate text-[11px] text-muted-foreground">
          <MapPin className="mr-1 inline h-3 w-3" aria-hidden />
          {match.location}
        </p>
      </div>
    </Link>
  );
}

type TournamentHubRecentMatchesSectionProps = {
  readonly matches: readonly TournamentHubMatch[];
};

export function TournamentHubRecentMatchesSection({
  matches,
}: TournamentHubRecentMatchesSectionProps) {
  return (
    <section>
      <TournamentHubSectionHeader
        icon={Trophy}
        title="Partidas recentes"
        subtitle="Últimos resultados do torneio"
      />
      {matches.length === 0 ? (
        <TournamentHubEmptyState text="Nenhuma partida finalizada ainda." />
      ) : (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {matches.map((match) => (
            <RecentMatchCard key={match.id} match={match} />
          ))}
        </div>
      )}
    </section>
  );
}

type TournamentHubUpcomingMatchesSectionProps = {
  readonly matches: readonly TournamentHubMatch[];
};

export function TournamentHubUpcomingMatchesSection({
  matches,
}: TournamentHubUpcomingMatchesSectionProps) {
  return (
    <section>
      <TournamentHubSectionHeader
        icon={CalendarDays}
        title="Próximas partidas"
        subtitle="Agenda do torneio"
      />
      {matches.length === 0 ? (
        <TournamentHubEmptyState text="Nenhuma partida agendada." />
      ) : (
        <ul className="divide-y divide-border overflow-hidden rounded-2xl border border-border bg-card">
          {matches.map((match) => (
            <li key={match.id}>
              <Link
                to={entityPaths.match(match.id)}
                className="flex items-center gap-3 p-3 transition-colors hover:bg-accent/40"
              >
                <div className="flex h-10 w-10 shrink-0 flex-col items-center justify-center rounded-xl bg-primary/10 text-center text-primary">
                  <span className="text-[9px] font-bold uppercase">
                    {new Date(match.date).toLocaleString("pt-BR", {
                      month: "short",
                      timeZone: "UTC",
                    })}
                  </span>
                  <span className="-mt-0.5 font-mono text-sm font-bold leading-none">
                    {new Date(match.date).getUTCDate()}
                  </span>
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold">
                    <EntityLink
                      to={entityPaths.team(match.teamAId)}
                      className="hover:text-primary"
                      onClick={(event) => event.stopPropagation()}
                    >
                      {match.teamA}
                    </EntityLink>{" "}
                    <span className="text-muted-foreground">vs</span>{" "}
                    <EntityLink
                      to={entityPaths.team(match.teamBId)}
                      className="hover:text-primary"
                      onClick={(event) => event.stopPropagation()}
                    >
                      {match.teamB}
                    </EntityLink>
                  </p>
                  <p className="truncate text-[11px] text-muted-foreground">{match.location}</p>
                </div>
                <MatchStatusBadge status={match.status} />
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
