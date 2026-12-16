import { useEffect, useMemo, useState } from "react";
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/components/ui/select";
import { cn } from "@/shared/utils";
import { MatchEventTypeIcon } from "@/modules/organizer/components/match-event-type-icon";
import {
  createOrganizerMatchEventId,
  getOrganizerMatchEventLabel,
} from "@/modules/organizer/services/match-events.service";
import type {
  OrganizerMatchEvent,
  OrganizerMatchEventType,
  OrganizerRosterPlayer,
} from "@/modules/organizer/types/organizer.types";

type AddMatchEventModalProps = {
  readonly open: boolean;
  readonly onOpenChange: (open: boolean) => void;
  readonly teamA: {
    readonly id: string;
    readonly name: string;
    readonly players: readonly OrganizerRosterPlayer[];
  };
  readonly teamB: {
    readonly id: string;
    readonly name: string;
    readonly players: readonly OrganizerRosterPlayer[];
  };
  readonly playedPlayerIds: ReadonlySet<string>;
  readonly onSubmit: (event: OrganizerMatchEvent) => void;
};

const EVENT_TYPES: readonly OrganizerMatchEventType[] = [
  "GOAL",
  "YELLOW_CARD",
  "RED_CARD",
];

export function AddMatchEventModal({
  open,
  onOpenChange,
  teamA,
  teamB,
  playedPlayerIds,
  onSubmit,
}: AddMatchEventModalProps) {
  const [eventType, setEventType] = useState<OrganizerMatchEventType>("GOAL");
  const [teamId, setTeamId] = useState(teamA.id);
  const [playerId, setPlayerId] = useState("");
  const [relatedPlayerId, setRelatedPlayerId] = useState("");
  const [minute, setMinute] = useState("10");
  const [error, setError] = useState<string | null>(null);

  const selectedTeam = teamId === teamA.id ? teamA : teamB;
  const activePlayers = useMemo(
    () => selectedTeam.players.filter((player) => playedPlayerIds.has(player.id)),
    [playedPlayerIds, selectedTeam.players],
  );

  useEffect(() => {
    if (!open) {
      return;
    }
    setEventType("GOAL");
    setTeamId(teamA.id);
    setPlayerId("");
    setRelatedPlayerId("");
    setMinute("10");
    setError(null);
  }, [open, teamA.id]);

  const handleSubmit = () => {
    const parsedMinute = Number.parseInt(minute, 10);
    if (!playerId) {
      setError("Selecione o jogador do evento.");
      return;
    }
    if (!playedPlayerIds.has(playerId)) {
      setError("O jogador precisa estar marcado como tendo jogado.");
      return;
    }
    if (Number.isNaN(parsedMinute) || parsedMinute < 0 || parsedMinute > 120) {
      setError("Informe um minuto válido entre 0 e 120.");
      return;
    }
    if (eventType === "GOAL" && relatedPlayerId && relatedPlayerId === playerId) {
      setError("O jogador não pode assistir o próprio gol.");
      return;
    }
    if (
      eventType === "GOAL" &&
      relatedPlayerId &&
      !playedPlayerIds.has(relatedPlayerId)
    ) {
      setError("O jogador da assistência precisa ter jogado a partida.");
      return;
    }

    onSubmit({
      id: createOrganizerMatchEventId(),
      type: eventType,
      teamId,
      playerId,
      minute: parsedMinute,
      relatedPlayerId:
        eventType === "GOAL" && relatedPlayerId ? relatedPlayerId : null,
    });
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Adicionar evento</DialogTitle>
          <DialogDescription>
            Registre um gol ou cartão para atualizar automaticamente as estatísticas.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <div className="grid grid-cols-3 gap-2">
            {EVENT_TYPES.map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => setEventType(type)}
                className={cn(
                  "rounded-lg border px-3 py-3 text-center text-sm font-medium transition-colors",
                  eventType === type
                    ? "border-primary bg-primary/10 text-primary"
                    : "border-border bg-card text-muted-foreground hover:border-primary/40",
                )}
              >
                <div className="flex justify-center">
                  <MatchEventTypeIcon type={type} size="md" />
                </div>
                <div className="mt-1 text-[11px]">{getOrganizerMatchEventLabel(type)}</div>
              </button>
            ))}
          </div>

          <Field label="Time">
            <Select value={teamId} onValueChange={(value) => {
              setTeamId(value);
              setPlayerId("");
              setRelatedPlayerId("");
            }}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value={teamA.id}>{teamA.name}</SelectItem>
                <SelectItem value={teamB.id}>{teamB.name}</SelectItem>
              </SelectContent>
            </Select>
          </Field>

          <Field label="Jogador">
            <Select value={playerId} onValueChange={setPlayerId}>
              <SelectTrigger>
                <SelectValue placeholder="Selecione o jogador" />
              </SelectTrigger>
              <SelectContent>
                {activePlayers.map((player) => (
                  <SelectItem key={player.id} value={player.id}>
                    {player.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </Field>

          <Field label="Minuto">
            <Input
              type="number"
              min={0}
              max={120}
              value={minute}
              onChange={(event) => setMinute(event.target.value)}
              placeholder="Ex.: 23"
            />
          </Field>

          {eventType === "GOAL" ? (
            <Field label="Assistência (opcional)">
              <Select
                value={relatedPlayerId || "none"}
                onValueChange={(value) =>
                  setRelatedPlayerId(value === "none" ? "" : value)
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Sem assistência" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="none">Sem assistência</SelectItem>
                  {activePlayers
                    .filter((player) => player.id !== playerId)
                    .map((player) => (
                      <SelectItem key={player.id} value={player.id}>
                        {player.name}
                      </SelectItem>
                    ))}
                </SelectContent>
              </Select>
            </Field>
          ) : null}

          {error ? <p className="text-sm text-destructive">{error}</p> : null}
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancelar
          </Button>
          <Button onClick={handleSubmit}>Adicionar evento</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function Field({
  label,
  children,
}: {
  readonly label: string;
  readonly children: React.ReactNode;
}) {
  return (
    <label className="block space-y-1.5">
      <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
        {label}
      </span>
      {children}
    </label>
  );
}
