import { EntityLink } from "@/shared/components/navigation/entity-link";
import {
  formatTournamentAwardStatLabel,
  TOURNAMENT_AWARD_CATALOG,
  type TournamentAwardType,
} from "@/shared/constants/tournament-award-catalog";
import { entityPaths } from "@/shared/navigation/entity-paths";
import { cn } from "@/shared/utils";

type TournamentAwardCardProps = {
  readonly type: TournamentAwardType;
  readonly playerName: string;
  readonly playerId: string;
  readonly teamName: string;
  readonly statValue?: number | null;
  readonly className?: string;
};

export function TournamentAwardCard({
  type,
  playerName,
  playerId,
  teamName,
  statValue,
  className,
}: TournamentAwardCardProps) {
  const entry = TOURNAMENT_AWARD_CATALOG[type];
  const statLabel =
    statValue != null && statValue > 0 ? formatTournamentAwardStatLabel(type, statValue) : null;

  return (
    <article
      className={cn(
        "rounded-2xl border border-primary/30 bg-gradient-to-br from-primary/15 via-card to-card p-4 backdrop-blur",
        className,
      )}
    >
      <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-primary/80">
        <entry.icon className="h-3.5 w-3.5" aria-hidden />
        {entry.label}
      </div>
      <EntityLink
        to={entityPaths.player(playerId)}
        className="mt-2 block font-display text-lg font-extrabold leading-tight hover:text-primary"
      >
        {playerName}
      </EntityLink>
      <p className="mt-1 text-xs text-muted-foreground">{teamName}</p>
      {statLabel ? (
        <p className="mt-2 text-sm font-semibold tabular-nums text-foreground">{statLabel}</p>
      ) : null}
    </article>
  );
}
