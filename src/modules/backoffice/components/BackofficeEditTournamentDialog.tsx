import { useEffect, useState, type FormEvent } from "react";
import { Loader2 } from "lucide-react";
import type { AdminTournamentDetail } from "@/modules/backoffice/types/admin.types";
import { DatePickerField } from "@/shared/components/DatePickerField";
import { Button } from "@/shared/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/shared/components/ui/dialog";
import { Input } from "@/shared/components/ui/input";
import { Textarea } from "@/shared/components/ui/textarea";

type BackofficeEditTournamentDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  tournament: AdminTournamentDetail;
  onSubmit: (input: {
    name: string;
    description: string;
    city: string;
    state: string;
    startDate: string;
    endDate: string;
  }) => Promise<void>;
  isSubmitting?: boolean;
};

export function BackofficeEditTournamentDialog({
  open,
  onOpenChange,
  tournament,
  onSubmit,
  isSubmitting = false,
}: BackofficeEditTournamentDialogProps) {
  const [name, setName] = useState(tournament.name);
  const [description, setDescription] = useState(tournament.description);
  const [city, setCity] = useState(tournament.city);
  const [state, setState] = useState(tournament.state);
  const [startDate, setStartDate] = useState<Date | undefined>(new Date(tournament.startDate));
  const [endDate, setEndDate] = useState<Date | undefined>(new Date(tournament.endDate));
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    setName(tournament.name);
    setDescription(tournament.description);
    setCity(tournament.city);
    setState(tournament.state);
    setStartDate(new Date(tournament.startDate));
    setEndDate(new Date(tournament.endDate));
    setError(null);
  }, [open, tournament]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);

    if (!name.trim() || !city.trim() || !state.trim()) {
      setError("Nome, cidade e estado são obrigatórios.");
      return;
    }

    if (!startDate || !endDate) {
      setError("Preencha as datas de início e término.");
      return;
    }

    const startDateTime = startDate.toISOString();
    const endDateTime = endDate.toISOString();

    if (new Date(endDateTime).getTime() < new Date(startDateTime).getTime()) {
      setError("A data de término deve ser maior ou igual ao início.");
      return;
    }

    try {
      await onSubmit({
        name: name.trim(),
        description: description.trim(),
        city: city.trim(),
        state: state.trim().toUpperCase(),
        startDate: startDateTime,
        endDate: endDateTime,
      });
      onOpenChange(false);
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : String(submitError));
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Editar campeonato</DialogTitle>
          <DialogDescription>
            Apenas campeonatos com status &quot;Em breve&quot; podem ser editados.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium" htmlFor="edit-tournament-name">
              Nome
            </label>
            <Input
              id="edit-tournament-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Ex.: Copa de Inverno 2026"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium" htmlFor="edit-tournament-description">
              Descrição
            </label>
            <Textarea
              id="edit-tournament-description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Formato, período, clubes participantes..."
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <label className="text-sm font-medium" htmlFor="edit-tournament-city">
                Cidade
              </label>
              <Input
                id="edit-tournament-city"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="Ex.: São Paulo"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium" htmlFor="edit-tournament-state">
                Estado (UF)
              </label>
              <Input
                id="edit-tournament-state"
                value={state}
                onChange={(e) => setState(e.target.value)}
                maxLength={2}
                placeholder="Ex.: SP"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <DatePickerField label="Início" value={startDate} onChange={setStartDate} />
            <DatePickerField label="Término" value={endDate} onChange={setEndDate} />
          </div>

          {error && <p className="text-sm text-destructive">{error}</p>}

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancelar
            </Button>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Salvar
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
