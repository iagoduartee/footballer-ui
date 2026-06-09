import { Trash2 } from "lucide-react";
import { MatchEventTypeIcon } from "@/modules/organizer/components/match-event-type-icon";
import { Button } from "@/shared/components/ui/button";
import { cn } from "@/shared/utils";
import type {
  OrganizerMatchEvent,
  OrganizerRosterPlayer,
} from "@/modules/organizer/types/organizer.types";

type MatchEventTimelineProps = {
  readonly events: readonly OrganizerMatchEvent[];
  readonly rosterA: readonly OrganizerRosterPlayer[];
  readonly rosterB: readonly OrganizerRosterPlayer[];
  readonly readOnly: boolean;
  readonly onRemove?: (eventId: string) => void;
};

export function MatchEventTimeline({
  events,
  rosterA,
  rosterB,
  readOnly,
  onRemove,
}: MatchEventTimelineProps) {
  const playerNames = new Map(
    [...rosterA, ...rosterB].map((player) => [player.id, player.name]),
  );
  const sortedEvents = [...events].sort((left, right) => {
    if (left.minute !== right.minute) {
      return left.minute - right.minute;
    }
    return left.id.localeCompare(right.id);
  });

  if (!sortedEvents.length) {
    return (
      <div className="rounded-xl border border-dashed border-border bg-card/40 px-4 py-8 text-center">
        <p className="text-sm text-muted-foreground">
          Nenhum evento registrado ainda. Adicione gols e cartoes para montar a timeline.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-xl border border-border bg-card">
      <div className="border-b border-border bg-muted/40 px-4 py-2.5">
        <h2 className="font-display text-sm font-semibold uppercase tracking-wider">
          Timeline da partida
        </h2>
      </div>
      <ol className="divide-y divide-border">
        {sortedEvents.map((event) => {
          const playerName = playerNames.get(event.playerId) ?? "Jogador";
          const relatedPlayerName = event.relatedPlayerId
            ? playerNames.get(event.relatedPlayerId) ?? "Jogador"
            : null;

          return (
            <li
              key={event.id}
              className={cn(
                "flex items-start justify-between gap-3 px-4 py-3",
                event.type === "GOAL" && "bg-primary/5",
                event.type === "YELLOW_CARD" && "bg-warning/5",
                event.type === "RED_CARD" && "bg-destructive/5",
              )}
            >
              <div className="min-w-0">
                <div className="flex items-center gap-2 text-sm font-medium">
                  <MatchEventTypeIcon type={event.type} />
                  <span className="font-mono text-xs text-muted-foreground tabular-nums">
                    {event.minute}'
                  </span>
                  <span className="truncate">{playerName}</span>
                </div>
                {event.type === "GOAL" && relatedPlayerName ? (
                  <p className="mt-1 flex items-center gap-1.5 text-xs text-muted-foreground">
                    <MatchEventTypeIcon type="ASSIST" />
                    <span>Assistencia: {relatedPlayerName}</span>
                  </p>
                ) : null}
              </div>
              {!readOnly && onRemove ? (
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 shrink-0 text-muted-foreground hover:text-destructive"
                  onClick={() => onRemove(event.id)}
                  title="Remover evento"
                >
                  <Trash2 className="h-4 w-4" aria-hidden />
                </Button>
              ) : null}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
