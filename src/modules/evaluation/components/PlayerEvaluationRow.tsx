import { useState } from "react";
import { BarChart2, StickyNote } from "lucide-react";
import { FutsalPositionBadge } from "@/components/PositionBadge";
import { StarRatingInput } from "@/shared/components/StarRatingInput";
import { Button } from "@/shared/components/ui/button";
import { Textarea } from "@/shared/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/shared/components/ui/dialog";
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
  onNotesChange: (playerId: string, notes: string) => void;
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
  onNotesChange,
}: PlayerEvaluationRowProps) {
  const [statsOpen, setStatsOpen] = useState(false);
  const [notesOpen, setNotesOpen] = useState(false);
  const [draftNotes, setDraftNotes] = useState(player.notes ?? "");
  const complete = RATING_FIELDS.every(({ key }) => player.ratings[key] > 0);
  const hasNotes = (player.notes ?? "").trim().length > 0;

  const openNotes = () => {
    setDraftNotes(player.notes ?? "");
    setNotesOpen(true);
  };

  const saveNotes = () => {
    onNotesChange(player.id, draftNotes);
    setNotesOpen(false);
  };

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
        <td className="px-3 py-2.5 text-center">
          <Button
            type="button"
            variant={hasNotes ? "outline" : "ghost"}
            size="sm"
            className={cn(
              "h-8 gap-1 px-2 text-xs",
              hasNotes && "border-primary/40 text-primary hover:text-primary",
            )}
            onClick={openNotes}
            aria-label={`${hasNotes ? "Editar" : "Adicionar"} anotações de ${player.name}`}
          >
            <StickyNote className="h-3.5 w-3.5" aria-hidden />
            {hasNotes ? "Editar" : "Adicionar"}
          </Button>
        </td>
      </tr>

      <PlayerMatchStatsDialog
        player={player}
        open={statsOpen}
        onOpenChange={setStatsOpen}
      />

      <Dialog open={notesOpen} onOpenChange={setNotesOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Anotações · {player.name}</DialogTitle>
            <DialogDescription>
              Registre observações sobre desempenho, atitude e pontos a melhorar.
            </DialogDescription>
          </DialogHeader>
          <Textarea
            value={draftNotes}
            onChange={(event) => setDraftNotes(event.target.value)}
            placeholder="Ex.: Excelente posicionamento na defesa, precisa melhorar o passe longo..."
            className="min-h-[140px] resize-none"
            disabled={readOnly}
            maxLength={500}
          />
          <p className="text-right text-[11px] text-muted-foreground">
            {draftNotes.length}/500
          </p>
          <DialogFooter>
            <Button variant="outline" onClick={() => setNotesOpen(false)}>
              Cancelar
            </Button>
            <Button onClick={saveNotes} disabled={readOnly}>
              Salvar anotação
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
