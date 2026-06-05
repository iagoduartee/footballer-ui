import { FutsalPositionBadge } from "@/components/PositionBadge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/shared/components/ui/dialog";
import type { EvaluationPlayer } from "@/modules/evaluation/types/evaluation.types";

type PlayerMatchStatsDialogProps = {
  player: EvaluationPlayer | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

function StatItem({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-md border border-border bg-muted/30 px-3 py-2 text-center">
      <div className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
        {label}
      </div>
      <div className="mt-1 font-mono text-xl font-bold tabular-nums">{value}</div>
    </div>
  );
}

export function PlayerMatchStatsDialog({
  player,
  open,
  onOpenChange,
}: PlayerMatchStatsDialogProps) {
  if (!player) return null;

  const { matchStats } = player;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Estatisticas da partida</DialogTitle>
          <DialogDescription>Desempenho registrado nesta partida.</DialogDescription>
        </DialogHeader>

        <div className="flex flex-wrap items-center gap-2">
          <span className="font-medium">{player.name}</span>
          <span className="font-mono text-xs text-muted-foreground">#{player.number}</span>
          <FutsalPositionBadge value={player.positionLabel} />
          {matchStats.isMvp ? (
            <span className="inline-flex items-center rounded-md bg-warning/15 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-warning">
              MVP
            </span>
          ) : null}
        </div>

        {!matchStats.played ? (
          <p className="rounded-md border border-dashed border-border bg-muted/20 px-3 py-4 text-center text-sm text-muted-foreground">
            Nao participou desta partida.
          </p>
        ) : (
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            <StatItem label="Gols" value={matchStats.goals} />
            <StatItem label="Assistencias" value={matchStats.assists} />
            <StatItem label="CA" value={matchStats.yellow} />
            <StatItem label="CV" value={matchStats.red} />
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
