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
      <div className="text-[8px] uppercase tracking-[0.15em] text-muted-foreground sm:text-[9px] sm:tracking-[0.2em]">
        {label}
      </div>
      <div className="mt-0.5 font-display text-xl font-bold tabular-nums sm:text-2xl">{value}</div>
    </div>
  );
}

function MvpLabel({ className }: { className?: string }) {
  return (
    <div
      className={`flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.22em] text-warning ${className ?? ""}`}
    >
      <Sparkles className="h-3.5 w-3.5 shrink-0" />
      MVP da Partida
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
      className="relative overflow-hidden rounded-2xl border border-warning/40 bg-card p-4 sm:p-6"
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
      <div className="relative space-y-4">
        <MvpLabel className="sm:hidden" />

        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-5">
          <div className="flex min-w-0 items-start gap-3 sm:items-center sm:gap-5">
            <div className="relative shrink-0">
              <div
                className="absolute -inset-1 rounded-full opacity-70 blur-md"
                style={{
                  background:
                    "conic-gradient(from 180deg, color-mix(in oklab, var(--warning) 60%, transparent), color-mix(in oklab, var(--primary) 50%, transparent), color-mix(in oklab, var(--warning) 60%, transparent))",
                }}
              />
              <div className="relative flex h-14 w-14 items-center justify-center rounded-full border border-warning/50 bg-background font-display text-base font-bold text-warning sm:h-20 sm:w-20 sm:text-xl">
                {getInitials(player.name)}
                <span className="absolute -bottom-1 -right-1 flex h-6 w-6 items-center justify-center rounded-full border border-warning/60 bg-background shadow sm:h-7 sm:w-7">
                  <Trophy className="h-3 w-3 text-warning sm:h-3.5 sm:w-3.5" />
                </span>
              </div>
            </div>

            <div className="min-w-0 flex-1">
              <MvpLabel className="hidden sm:flex" />
              <EntityLink
                to={entityPaths.player(player.id)}
                className="mt-0 block break-words font-display text-xl font-bold leading-tight sm:mt-1 sm:text-3xl"
              >
                {player.name}
              </EntityLink>
              <div className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted-foreground">
                {player.position ? <PositionBadge position={player.position} /> : null}
                <EntityLink
                  to={entityPaths.team(player.teamId)}
                  className="break-words hover:text-foreground"
                >
                  {teamName}
                </EntityLink>
                <span className="shrink-0">·</span>
                <span className="shrink-0">#{player.number}</span>
              </div>
            </div>
          </div>

          <div className="grid w-full shrink-0 grid-cols-3 gap-1 rounded-xl border border-warning/20 bg-background/50 px-2 py-3 sm:flex sm:w-auto sm:items-center sm:gap-6 sm:border-0 sm:bg-transparent sm:p-0">
            <MiniStat label="Gols" value={player.goals} />
            <MiniStat label="Assist." value={player.assists} />
            <div className="flex flex-col items-center">
              <div className="text-[8px] uppercase tracking-[0.15em] text-muted-foreground sm:text-[9px] sm:tracking-[0.2em]">
                Nota
              </div>
              <RatingBadge
                rating={player.rating}
                className="mt-1 h-8 min-w-14 text-sm sm:h-9 sm:min-w-16 sm:text-base"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
