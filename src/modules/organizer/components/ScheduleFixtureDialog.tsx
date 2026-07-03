import { useState, type FormEvent } from "react";
import { CalendarDays, Loader2 } from "lucide-react";
import { Button } from "@/shared/components/ui/button";
import { DatePickerField } from "@/shared/components/DatePickerField";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/shared/components/ui/dialog";
import { Input } from "@/shared/components/ui/input";
import type { OrganizerMatch } from "@/modules/organizer/types/organizer.types";
import type { UpdateOrganizerMatchScheduleInput } from "@/modules/organizer/types/organizer.types";

type ScheduleFixtureDialogProps = {
  readonly open: boolean;
  readonly onOpenChange: (open: boolean) => void;
  readonly match: OrganizerMatch | null;
  readonly tournamentId: string;
  readonly onSchedule: (input: UpdateOrganizerMatchScheduleInput) => Promise<void>;
  readonly isSubmitting?: boolean;
};

export function ScheduleFixtureDialog({
  open,
  onOpenChange,
  match,
  tournamentId,
  onSchedule,
  isSubmitting = false,
}: ScheduleFixtureDialogProps) {
  const [matchDate, setMatchDate] = useState<Date | undefined>(undefined);
  const [location, setLocation] = useState("");
  const [error, setError] = useState<string | null>(null);

  const reset = () => {
    setMatchDate(undefined);
    setLocation("");
    setError(null);
  };

  const isReschedule = Boolean(
    match?.date || (match?.location && match.location !== "—"),
  );

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!match) return;
    if (!matchDate && !location.trim()) {
      setError("Informe ao menos a data ou o local da partida.");
      return;
    }
    try {
      await onSchedule({
        matchId: match.id,
        tournamentId,
        ...(matchDate ? { matchDate: matchDate.toISOString() } : {}),
        ...(location.trim() ? { location: location.trim() } : {}),
      });
      reset();
      onOpenChange(false);
    } catch {
      setError("Não foi possível agendar a partida. Tente novamente.");
    }
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(nextOpen) => {
        if (!nextOpen) reset();
        onOpenChange(nextOpen);
      }}
    >
      <DialogContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 font-display">
              <CalendarDays className="h-5 w-5 text-primary" aria-hidden />
              {isReschedule ? "Reagendar partida" : "Agendar partida"}
            </DialogTitle>
            <DialogDescription>
              {match
                ? `${match.teamA} x ${match.teamB}${match.roundNumber ? ` · Rodada ${match.roundNumber}` : ""}`
                : "Selecione uma partida para agendar."}
            </DialogDescription>
          </DialogHeader>

          <DatePickerField
            label="Data da partida"
            value={matchDate}
            disabled={isSubmitting}
            onChange={setMatchDate}
          />

          <div>
            <label className="mb-1.5 block text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
              Local
            </label>
            <Input
              value={location}
              onChange={(event) => setLocation(event.target.value)}
              placeholder="Ex.: Ginásio Municipal"
              disabled={isSubmitting}
            />
          </div>

          {error ? <p className="text-xs text-destructive">{error}</p> : null}

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)} disabled={isSubmitting}>
              Cancelar
            </Button>
            <Button type="submit" disabled={isSubmitting || !match}>
              {isSubmitting ? (
                <>
                  <Loader2 className="mr-1 h-4 w-4 animate-spin" aria-hidden />
                  Salvando…
                </>
              ) : (
                "Salvar agendamento"
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
