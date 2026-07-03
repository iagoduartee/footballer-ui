import { useState } from "react";
import { ChevronDown, Trophy } from "lucide-react";
import { TeamCrest } from "@/components/TeamCrest";
import { PositionBadge } from "@/components/PositionBadge";
import { RatingBadge } from "@/components/RatingBadge";
import { EntityLink } from "@/shared/components/navigation/entity-link";
import { APP_ROUTE_PATHS } from "@/core/auth/role-config";
import { entityPaths } from "@/shared/navigation/entity-paths";
import type {
  MatchDetails,
  MatchDetailsPlayerPerformance,
  MatchDetailsTeam,
} from "@/modules/match/types/match-details.types";
import { getInitials, shortTeamName } from "@/modules/match/utils/match-details-view.utils";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/shared/components/ui/collapsible";
import { cn } from "@/shared/utils";

type MatchTeamPerformanceSectionProps = {
  match: MatchDetails;
  highlightPlayerId: string | null;
};

function isCurrentPlayer(
  player: MatchDetailsPlayerPerformance,
  highlightPlayerId: string | null,
): boolean {
  return highlightPlayerId != null && player.id === highlightPlayerId;
}

function CardIndicators({
  count,
  variant,
}: {
  count: number;
  variant: "yellow" | "red";
}) {
  if (count <= 0) {
    return <span className="text-muted-foreground/40">—</span>;
  }

  const cardClass =
    variant === "yellow"
      ? "bg-warning"
      : "bg-destructive";

  return (
    <span
      className="inline-flex items-center justify-center gap-0.5"
      aria-label={`${count} cartão${count > 1 ? "s" : ""} ${variant === "yellow" ? "amarelo" : "vermelho"}`}
    >
      {Array.from({ length: count }, (_, index) => (
        <span key={index} className={cn("inline-block h-3 w-2.5 rounded-sm", cardClass)} />
      ))}
    </span>
  );
}

function TeamLineTable({
  team,
  players,
  highlightPlayerId,
}: {
  team: MatchDetailsTeam;
  players: MatchDetailsPlayerPerformance[];
  highlightPlayerId: string | null;
}) {
  return (
    <div>
      <div className="flex items-center gap-2.5 bg-muted/30 px-4 py-2.5">
        <TeamCrest short={team.short || shortTeamName(team.name)} size="sm" branding={team} />
        <EntityLink
          to={entityPaths.team(team.id)}
          className="font-display text-xs font-bold uppercase tracking-wider"
        >
          {team.name}
        </EntityLink>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="text-[10px] uppercase tracking-wider text-muted-foreground">
            <tr>
              <th className="px-3 py-2 text-left font-medium">#</th>
              <th className="px-3 py-2 text-left font-medium">Jogador</th>
              <th className="hidden px-2 py-2 text-left font-medium sm:table-cell">Pos</th>
              <th className="px-2 py-2 text-center font-medium">G</th>
              <th className="px-2 py-2 text-center font-medium">A</th>
              <th className="hidden px-2 py-2 text-center font-medium sm:table-cell">CA</th>
              <th className="hidden px-2 py-2 text-center font-medium sm:table-cell">CV</th>
              <th className="px-3 py-2 text-right font-medium">Nota</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border/60">
            {players.map((player) => {
              const isMe = isCurrentPlayer(player, highlightPlayerId);
              return (
                <tr
                  key={player.id}
                  className={cn(
                    "transition-colors hover:bg-accent/30",
                    player.isMvp && "bg-warning/5",
                    isMe && "bg-primary/8",
                    !player.played && "opacity-50",
                  )}
                >
                  <td className="px-3 py-2 font-mono text-xs tabular-nums text-muted-foreground">
                    {player.number}
                  </td>
                  <td className="px-3 py-2">
                    <div className="flex items-center gap-2">
                      <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-accent text-[10px] font-semibold">
                        {getInitials(player.name)}
                      </div>
                      <EntityLink
                        to={
                          isMe ? APP_ROUTE_PATHS.profile : entityPaths.player(player.id)
                        }
                        className="whitespace-nowrap font-medium"
                      >
                        {player.name}
                      </EntityLink>
                      {player.isMvp ? (
                        <Trophy className="h-3 w-3 text-warning" aria-label="MVP" />
                      ) : null}
                      {isMe ? (
                        <span className="rounded-md border border-primary/40 bg-primary/10 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider text-primary">
                          Você
                        </span>
                      ) : null}
                    </div>
                  </td>
                  <td className="hidden px-2 py-2 sm:table-cell">
                    {player.position ? (
                      <PositionBadge position={player.position} />
                    ) : (
                      <span className="text-muted-foreground/40">—</span>
                    )}
                  </td>
                  <td className="px-2 py-2 text-center font-mono text-xs tabular-nums">
                    {player.played ? player.goals : "—"}
                  </td>
                  <td className="px-2 py-2 text-center font-mono text-xs tabular-nums">
                    {player.played ? player.assists : "—"}
                  </td>
                  <td className="hidden px-2 py-2 text-center sm:table-cell">
                    {player.played ? (
                      <CardIndicators count={player.yellowCards} variant="yellow" />
                    ) : (
                      <span className="text-muted-foreground/40">—</span>
                    )}
                  </td>
                  <td className="hidden px-2 py-2 text-center sm:table-cell">
                    {player.played ? (
                      <CardIndicators count={player.redCards} variant="red" />
                    ) : (
                      <span className="text-muted-foreground/40">—</span>
                    )}
                  </td>
                  <td className="px-3 py-2 text-right">
                    {player.played && player.rating > 0 ? (
                      <RatingBadge rating={player.rating} />
                    ) : (
                      <span className="text-xs text-muted-foreground">—</span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function MatchTeamPerformanceSection({
  match,
  highlightPlayerId,
}: MatchTeamPerformanceSectionProps) {
  const [open, setOpen] = useState(false);

  return (
    <Collapsible open={open} onOpenChange={setOpen}>
      <section className="overflow-hidden rounded-2xl border border-border bg-card">
        <CollapsibleTrigger asChild>
          <button
            type="button"
            className="flex w-full items-center justify-between gap-3 px-5 py-4 text-left transition-colors hover:bg-accent/30"
          >
            <div>
              <h2 className="font-display text-sm font-bold uppercase tracking-[0.22em] text-foreground">
                Desempenho dos Jogadores
              </h2>
              <p className="mt-0.5 text-xs text-muted-foreground">
                {open ? "Toque para recolher" : "Toque para expandir e ver todas as notas"}
              </p>
            </div>
            <ChevronDown
              className={cn(
                "h-5 w-5 text-muted-foreground transition-transform",
                open && "rotate-180",
              )}
              aria-hidden
            />
          </button>
        </CollapsibleTrigger>
        <CollapsibleContent>
          <div className="border-t border-border">
            <TeamLineTable
              team={match.teamA}
              players={match.teamAPlayers}
              highlightPlayerId={highlightPlayerId}
            />
            <div className="h-px bg-border" />
            <TeamLineTable
              team={match.teamB}
              players={match.teamBPlayers}
              highlightPlayerId={highlightPlayerId}
            />
          </div>
        </CollapsibleContent>
      </section>
    </Collapsible>
  );
}
