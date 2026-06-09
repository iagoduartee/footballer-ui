import { useState } from "react";
import { BarChart2 } from "lucide-react";
import { FutsalPositionBadge } from "@/components/PositionBadge";
import { StarRatingInput } from "@/shared/components/StarRatingInput";
import { Button } from "@/shared/components/ui/button";
import { cn } from "@/shared/utils";
import { PlayerMatchStatsDialog } from "@/modules/evaluation/components/PlayerMatchStatsDialog";
import {
  RATING_FIELDS,
  type EvaluationPlayer,
  type PlayerRatingField,
} from "@/modules/evaluation/types/evaluation.types";

type PlayerEvaluationRowProps = {
  player: EvaluationPlayer;
  readOnly: boolean;
  onRatingChange: (playerId: string, field: PlayerRatingField, value: number) => void;
};

function getInitials(name: string): string {
  return name
    .split(" ")
    .filter(Boolean)
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export function PlayerEvaluationRow({
  player,
  readOnly,
  onRatingChange,
}: PlayerEvaluationRowProps) {
  const [statsOpen, setStatsOpen] = useState(false);
  const complete = RATING_FIELDS.every(({ key }) => player.ratings[key] > 0);

  return (
    <>
      <tr
        className={cn(
          "transition-colors hover:bg-accent/40",
          complete && "bg-primary/5",
        )}
      >
        <td className="px-3 py-2.5 font-mono text-xs text-muted-foreground tabular-nums">
          {player.number}
        </td>
        <td className="px-3 py-2.5">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent text-[11px] font-semibold">
              {getInitials(player.name)}
            </div>
            <span className="font-medium whitespace-nowrap">{player.name}</span>
          </div>
        </td>
        <td className="px-3 py-2.5">
          <FutsalPositionBadge value={player.positionLabel} />
        </td>
        <td className="px-3 py-2.5 text-center">
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="h-8 w-8"
            aria-label={`Ver estatísticas de ${player.name}`}
            onClick={() => setStatsOpen(true)}
          >
            <BarChart2 className="h-4 w-4" aria-hidden />
          </Button>
        </td>
        {RATING_FIELDS.map(({ key, label }) => (
          <td key={key} className="px-3 py-2.5 text-center">
            <div className="flex justify-center">
              <StarRatingInput
                value={player.ratings[key]}
                onChange={(value) => onRatingChange(player.id, key, value)}
                disabled={readOnly}
                size="sm"
                ariaLabel={label}
              />
            </div>
          </td>
        ))}
      </tr>

      <PlayerMatchStatsDialog
        player={player}
        open={statsOpen}
        onOpenChange={setStatsOpen}
      />
    </>
  );
}
