import { Sparkles, Trophy } from "lucide-react";
import { PositionBadge } from "@/components/PositionBadge";
import { RatingBadge } from "@/components/RatingBadge";
import { EntityLink } from "@/shared/components/navigation/entity-link";
import type { MatchDetails } from "@/modules/match/types/match-details.types";
import { findMvpPlayer, getInitials } from "@/modules/match/utils/match-details-view.utils";
import { entityPaths } from "@/shared/navigation/entity-paths";

type MatchMvpHighlightProps = {
  match: MatchDetails;
};

function MiniStat({ label, value }: { label: string; value: number }) {
  return (
    <div className="flex flex-col items-center">
      <div className="text-[9px] uppercase tracking-[0.2em] text-muted-foreground">{label}</div>
      <div className="mt-0.5 font-display text-2xl font-bold tabular-nums">{value}</div>
    </div>
  );
}

export function MatchMvpHighlight({ match }: MatchMvpHighlightProps) {
  const player = findMvpPlayer(match);
  if (!player) {
    return null;
  }

  const teamName =
    player.teamId === match.teamA.id ? match.teamA.name : match.teamB.name;

  return (
    <section
      className="relative overflow-hidden rounded-2xl border border-warning/40 bg-card p-5 sm:p-6"
      style={{
        boxShadow:
          "0 0 0 1px color-mix(in oklab, var(--warning) 20%, transparent) inset, 0 20px 60px -30px color-mix(in oklab, var(--warning) 70%, transparent)",
      }}
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(420px 180px at 0% 0%, color-mix(in oklab, var(--warning) 22%, transparent), transparent 60%), radial-gradient(380px 200px at 100% 120%, color-mix(in oklab, var(--primary) 18%, transparent), transparent 60%)",
        }}
      />
      <div className="relative flex flex-wrap items-center gap-5">
        <div className="relative">
          <div
            className="absolute -inset-1 rounded-full opacity-70 blur-md"
            style={{
              background:
                "conic-gradient(from 180deg, color-mix(in oklab, var(--warning) 60%, transparent), color-mix(in oklab, var(--primary) 50%, transparent), color-mix(in oklab, var(--warning) 60%, transparent))",
            }}
          />
          <div className="relative flex h-16 w-16 items-center justify-center rounded-full border border-warning/50 bg-background font-display text-lg font-bold text-warning sm:h-20 sm:w-20 sm:text-xl">
            {getInitials(player.name)}
            <span className="absolute -bottom-1 -right-1 flex h-7 w-7 items-center justify-center rounded-full border border-warning/60 bg-background shadow">
              <Trophy className="h-3.5 w-3.5 text-warning" />
            </span>
          </div>
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.22em] text-warning">
            <Sparkles className="h-3.5 w-3.5" />
            MVP da Partida
          </div>
          <EntityLink
            to={entityPaths.player(player.id)}
            className="mt-1 block truncate font-display text-2xl font-bold sm:text-3xl"
          >
            {player.name}
          </EntityLink>
          <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
            {player.position ? <PositionBadge position={player.position} /> : null}
            <EntityLink to={entityPaths.team(player.teamId)} className="truncate">
              {teamName}
            </EntityLink>
            <span>·</span>
            <span>#{player.number}</span>
          </div>
        </div>

        <div className="flex items-center gap-4 sm:gap-6">
          <MiniStat label="Gols" value={player.goals} />
          <MiniStat label="Assist." value={player.assists} />
          <div className="flex flex-col items-center">
            <div className="text-[9px] uppercase tracking-[0.2em] text-muted-foreground">Nota</div>
            <RatingBadge rating={player.rating} className="mt-1 h-9 min-w-16 text-base" />
          </div>
        </div>
      </div>
    </section>
  );
}
