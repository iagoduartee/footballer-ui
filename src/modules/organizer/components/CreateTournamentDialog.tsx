import { useState, type FormEvent } from "react";
import { Lock, Swords, Trophy } from "lucide-react";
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
import { Textarea } from "@/shared/components/ui/textarea";
import type { CreateTournamentInput, Tournament } from "@/modules/organizer/types/organizer.types";
import type { LeagueFormat, TournamentType } from "@/modules/organizer/types/organizer.types";
import { cn } from "@/shared/utils";

type CreateTournamentDialogProps = {
  readonly open: boolean;
  readonly onOpenChange: (open: boolean) => void;
  readonly onCreate: (input: CreateTournamentInput) => Promise<Tournament>;
  readonly onCreated?: (tournament: Tournament) => void;
  readonly isSubmitting?: boolean;
};

export function CreateTournamentDialog({
  open,
  onOpenChange,
  onCreate,
  onCreated,
  isSubmitting = false,
}: CreateTournamentDialogProps) {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [state, setState] = useState("");
  const [city, setCity] = useState("");
  const [startDate, setStartDate] = useState<Date | undefined>(undefined);
  const [endDate, setEndDate] = useState<Date | undefined>(undefined);
  const [type, setType] = useState<TournamentType>("LEAGUE");
  const [leagueFormat, setLeagueFormat] = useState<LeagueFormat>("SINGLE_LEG");
  const [error, setError] = useState<string | null>(null);

  const reset = () => {
    setName("");
    setDescription("");
    setState("");
    setCity("");
    setStartDate(undefined);
    setEndDate(undefined);
    setType("LEAGUE");
    setLeagueFormat("SINGLE_LEG");
    setError(null);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!name.trim()) {
      setError("O nome do campeonato é obrigatório.");
      return;
    }

    if (!state.trim()) {
      setError("O estado (UF) é obrigatório.");
      return;
    }

    if (!city.trim()) {
      setError("A cidade é obrigatória.");
      return;
    }

    if (!startDate || !endDate) {
      setError("Preencha a data de início e término.");
      return;
    }

    try {
      const startDateTime = new Date(startDate).toISOString();
      const endDateTime = new Date(endDate).toISOString();

      if (new Date(endDateTime).getTime() < new Date(startDateTime).getTime()) {
        setError("A data de término deve ser maior ou igual ao início.");
        return;
      }

      const tournament = await onCreate({
        name,
        description,
        state: state.trim().toUpperCase(),
        city: city.trim(),
        startDate: startDateTime,
        endDate: endDateTime,
        type,
        leagueFormat,
      });
      onCreated?.(tournament);
      reset();
      onOpenChange(false);
    } catch {
      setError("Não foi possível criar o campeonato. Tente novamente.");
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
            <DialogTitle className="font-display">Criar campeonato</DialogTitle>
            <DialogDescription>
              Defina os dados do campeonato. As partidas de liga serão geradas automaticamente ao iniciar.
            </DialogDescription>
          </DialogHeader>

          <div>
            <label className="mb-1.5 block text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
              Nome do campeonato
            </label>
            <Input
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="Ex.: Copa de Inverno 2026"
              autoFocus
              disabled={isSubmitting}
            />
          </div>

          <div>
            <label className="mb-1.5 block text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
              Descrição
            </label>
            <Textarea
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              placeholder="Formato, período, clubes participantes..."
              className="min-h-[90px] resize-none"
              disabled={isSubmitting}
            />
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
                Estado (UF)
              </label>
              <Input
                value={state}
                onChange={(event) => setState(event.target.value.toUpperCase())}
                placeholder="Ex.: RS"
                maxLength={2}
                disabled={isSubmitting}
              />
            </div>
            <div>
              <label className="mb-1.5 block text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
                Cidade
              </label>
              <Input
                value={city}
                onChange={(event) => setCity(event.target.value)}
                placeholder="Ex.: Charqueadas"
                disabled={isSubmitting}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <DatePickerField
              label="Data de início"
              value={startDate}
              disabled={isSubmitting}
              onChange={(date) => {
                setStartDate(date);
                if (date && endDate && date.getTime() > endDate.getTime()) {
                  setEndDate(date);
                }
              }}
            />
            <DatePickerField
              label="Data de término"
              value={endDate}
              disabled={isSubmitting}
              onChange={setEndDate}
              disableDate={(date) => (startDate ? date < startDate : false)}
            />
          </div>

          <div>
            <label className="mb-1.5 block text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
              Tipo de competição
            </label>
            <div className="grid gap-2 sm:grid-cols-2">
              <FormatOption
                icon={Trophy}
                title="Pontos corridos"
                description="Todos os times se enfrentam"
                selected={type === "LEAGUE"}
                onClick={() => setType("LEAGUE")}
              />
              <FormatOption
                icon={Swords}
                title="Mata-mata"
                description="Chaveamento eliminatório"
                selected={false}
                disabled
                disabledLabel="Em breve"
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
              Formato da liga
            </label>
            <div className="grid gap-2 sm:grid-cols-2">
              <FormatOption
                icon={Trophy}
                title="Turno único"
                description="Cada time joga uma vez contra os demais"
                selected={leagueFormat === "SINGLE_LEG"}
                onClick={() => setLeagueFormat("SINGLE_LEG")}
              />
              <FormatOption
                icon={Swords}
                title="Ida e volta"
                description="Confrontos em casa e fora"
                selected={false}
                disabled
                disabledLabel="Em breve"
              />
            </div>
          </div>

          {error && <p className="text-xs text-destructive">{error}</p>}

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              disabled={isSubmitting}
            >
              Cancelar
            </Button>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Criando..." : "Criar campeonato"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

function FormatOption({
  icon: Icon,
  title,
  description,
  selected,
  onClick,
  disabled,
  disabledLabel,
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
  selected: boolean;
  onClick?: () => void;
  disabled?: boolean;
  disabledLabel?: string;
}) {
  return (
    <button
      type="button"
      onClick={disabled ? undefined : onClick}
      disabled={disabled}
      aria-pressed={selected}
      className={cn(
        "rounded-lg border p-3 text-left transition-colors",
        selected
          ? "border-primary bg-primary/10"
          : "border-border bg-background/40 hover:border-primary/40",
        disabled && "cursor-not-allowed opacity-60 hover:border-border",
      )}
    >
      <div className="flex items-start gap-2">
        <Icon className={cn("mt-0.5 h-4 w-4", selected ? "text-primary" : "text-muted-foreground")} />
        <div className="min-w-0">
          <div className="flex items-center gap-1.5">
            <p className="text-sm font-semibold">{title}</p>
            {disabled ? (
              <span className="inline-flex items-center gap-1 rounded-full border border-border bg-muted px-1.5 py-0.5 text-[9px] uppercase tracking-widest text-muted-foreground">
                <Lock className="h-2.5 w-2.5" aria-hidden />
                {disabledLabel ?? "Em breve"}
              </span>
            ) : null}
          </div>
          <p className="mt-0.5 text-[11px] text-muted-foreground">{description}</p>
        </div>
      </div>
    </button>
  );
}
