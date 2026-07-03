import { CalendarDays, MapPin, Trophy } from "lucide-react";
import { TeamCrest } from "@/components/TeamCrest";
import { EntityLink } from "@/shared/components/navigation/entity-link";
import type { MatchDetails, MatchDetailsStatus, MatchDetailsTeam } from "@/modules/match/types/match-details.types";
import { entityPaths } from "@/shared/navigation/entity-paths";
import {
  getMatchStatusLabel,
  shortTeamName,
  type WinningSide,
} from "@/modules/match/utils/match-details-view.utils";
import { cn, formatMatchDate } from "@/shared/utils";

type MatchDetailsHeaderProps = {
  match: MatchDetails;
  winningSide: WinningSide;
};

function statusPillClass(status: MatchDetailsStatus): string {
  if (status === "FINISHED") {
    return "border-success/30 bg-success/10 text-success";
  }
  if (status === "AWAITING_EVALUATIONS") {
    return "border-warning/30 bg-warning/10 text-warning";
  }
  return "border-info/30 bg-info/10 text-info";
}

function Score({ value, dim }: { value: number; dim: boolean }) {
  return (
    <span
      className={cn(
        "font-display text-4xl font-extrabold tabular-nums leading-none transition-colors sm:text-7xl",
        dim ? "text-muted-foreground/50" : "text-foreground",
      )}
    >
      {value}
    </span>
  );
}

function TeamBlock({
  team,
  align,
  isWinner,
}: {
  team: MatchDetailsTeam;
  align: "left" | "right";
  isWinner: boolean;
}) {
  return (
    <div
      className={cn(
        "flex min-w-0 items-center gap-3 sm:gap-4",
        align === "right" ? "justify-end text-right" : "justify-start text-left",
      )}
    >
      {align === "left" ? (
        <TeamCrest
          short={team.short || shortTeamName(team.name)}
          size="lg"
          className="hidden shrink-0 sm:flex"
          branding={team}
        />
      ) : null}
      <div className="min-w-0">
        <div
          className={cn(
            "text-[9px] uppercase tracking-[0.22em] sm:text-[10px]",
            isWinner ? "text-primary" : "text-muted-foreground/70",
          )}
        >
          {isWinner ? "Vencedor" : align === "right" ? "Casa" : "Fora"}
        </div>
        <EntityLink
          to={entityPaths.team(team.id)}
          className="block break-words font-display text-sm font-bold leading-tight sm:text-2xl"
          title={team.name}
        >
          {team.name}
        </EntityLink>
      </div>
      {align === "right" ? (
        <TeamCrest
          short={team.short || shortTeamName(team.name)}
          size="lg"
          className="hidden shrink-0 sm:flex"
          branding={team}
        />
      ) : null}
    </div>
  );
}

export function MatchDetailsHeader({ match, winningSide }: MatchDetailsHeaderProps) {
  const isFinished = match.status === "FINISHED";

  return (
    <header
      className="relative overflow-hidden rounded-2xl border border-border bg-card/80 backdrop-blur"
      style={{
        backgroundImage:
          "radial-gradient(700px 220px at 50% -10%, color-mix(in oklab, var(--primary) 18%, transparent), transparent 65%), linear-gradient(180deg, color-mix(in oklab, var(--primary) 6%, transparent), transparent 40%)",
      }}
    >
      <div className="pitch-stripes h-1.5 w-full opacity-60" />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent, color-mix(in oklab, var(--primary) 40%, transparent), transparent)",
        }}
      />

      <div className="relative px-4 py-5 sm:px-8 sm:py-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[10px] uppercase tracking-[0.18em] text-muted-foreground sm:text-[11px]">
            <EntityLink
              to={entityPaths.tournament(match.tournamentId)}
              className="inline-flex items-center gap-1.5 hover:text-primary"
            >
              <Trophy className="h-3 w-3 text-primary/80" />
              {match.tournamentName}
            </EntityLink>
            <span className="text-border">·</span>
            <span className="inline-flex items-center gap-1.5">
              <CalendarDays className="h-3 w-3" />
              {formatMatchDate(match.date)}
            </span>
            <span className="text-border">·</span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3 w-3" />
              {match.location}
            </span>
          </div>
          <span
            className={cn(
              "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.18em]",
              statusPillClass(match.status),
            )}
          >
            {match.status === "AWAITING_EVALUATIONS" ? (
              <span className="h-1.5 w-1.5 rounded-full bg-warning" />
            ) : isFinished ? (
              <span className="h-1.5 w-1.5 rounded-full bg-success" />
            ) : null}
            {getMatchStatusLabel(match.status)}
          </span>
        </div>

        <div className="mt-5 grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-2 sm:mt-7 sm:gap-8">
          <TeamBlock team={match.teamA} align="right" isWinner={winningSide === "A"} />
          <div className="flex items-baseline gap-2 sm:gap-4">
            <Score value={match.scoreA} dim={winningSide === "B"} />
            <span className="font-display text-2xl font-light text-muted-foreground/60 sm:text-3xl">
              :
            </span>
            <Score value={match.scoreB} dim={winningSide === "A"} />
          </div>
          <TeamBlock team={match.teamB} align="left" isWinner={winningSide === "B"} />
        </div>

        <div className="mt-5 flex items-center justify-center text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
          {winningSide === "D" ? "Tempo Final · Empate" : "Tempo Final"}
        </div>
      </div>
    </header>
  );
}
