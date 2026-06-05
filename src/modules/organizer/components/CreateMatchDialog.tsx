import { useEffect, useMemo, useState, type FormEvent } from "react";
import { ApiError } from "@/core/api/errors";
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/components/ui/select";
import { useOrganizerTournamentQuery } from "@/modules/organizer/queries/useOrganizerTournamentQuery";
import type {
  OrganizerMatch,
  ParticipatingTeam,
  ScheduleOrganizerMatchInput,
  Tournament,
} from "@/modules/organizer/types/organizer.types";

type CreateMatchDialogProps = {
  readonly open: boolean;
  readonly onOpenChange: (open: boolean) => void;
  readonly tournaments: readonly Tournament[];
  readonly defaultTournamentId?: string;
  readonly onCreate: (input: ScheduleOrganizerMatchInput) => Promise<OrganizerMatch>;
  readonly onCreated?: (match: OrganizerMatch) => void;
  readonly isSubmitting?: boolean;
};

export function CreateMatchDialog({
  open,
  onOpenChange,
  tournaments,
  defaultTournamentId,
  onCreate,
  onCreated,
  isSubmitting = false,
}: CreateMatchDialogProps) {
  const fallbackTournamentId = useMemo(
    () =>
      defaultTournamentId ??
      tournaments.find((tournament) => tournament.status === "In Progress")?.id ??
      tournaments[0]?.id ??
      "",
    [defaultTournamentId, tournaments],
  );

  const [tournamentId, setTournamentId] = useState(fallbackTournamentId);
  const [teamAId, setTeamAId] = useState("");
  const [teamBId, setTeamBId] = useState("");
  const [matchDate, setMatchDate] = useState<Date | undefined>(undefined);
  const [location, setLocation] = useState("");
  const [error, setError] = useState<string | null>(null);

  const teamsFromProps = useMemo(
    () => tournaments.find((tournament) => tournament.id === tournamentId)?.participatingTeams ?? [],
    [tournaments, tournamentId],
  );

  const shouldFetchTournamentDetail =
    open && Boolean(tournamentId) && teamsFromProps.length === 0;

  const tournamentDetailQuery = useOrganizerTournamentQuery(tournamentId, {
    enabled: shouldFetchTournamentDetail,
  });

  const availableTeams = useMemo((): readonly ParticipatingTeam[] => {
    if (teamsFromProps.length > 0) {
      return teamsFromProps;
    }
    return tournamentDetailQuery.data?.tournament.participatingTeams ?? [];
  }, [teamsFromProps, tournamentDetailQuery.data?.tournament.participatingTeams]);

  const canSelectTeams = availableTeams.length >= 2;
  const isLoadingTeams = shouldFetchTournamentDetail && tournamentDetailQuery.isLoading;

  const teamsHelperMessage = useMemo(() => {
    if (isLoadingTeams) {
      return null;
    }
    if (availableTeams.length === 0) {
      return "Nenhuma equipe aprovada neste torneio. Aprove inscricoes antes de criar partidas.";
    }
    if (availableTeams.length === 1) {
      return "E necessario ter pelo menos duas equipes aprovadas para criar uma partida.";
    }
    return null;
  }, [availableTeams.length, isLoadingTeams]);

  useEffect(() => {
    if (!open) {
      return;
    }

    setTournamentId(fallbackTournamentId);
    setTeamAId("");
    setTeamBId("");
    setMatchDate(undefined);
    setLocation("");
    setError(null);
  }, [open, fallbackTournamentId]);

  const handleTournamentChange = (value: string) => {
    setTournamentId(value);
    setTeamAId("");
    setTeamBId("");
    setError(null);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!tournamentId) return setError("Selecione um torneio.");
    if (!canSelectTeams) {
      return setError(
        teamsHelperMessage ?? "Selecione um torneio com pelo menos duas equipes aprovadas.",
      );
    }
    if (!teamAId || !teamBId) return setError("As duas equipes sao obrigatorias.");
    if (teamAId === teamBId) return setError("Equipe A e Equipe B nao podem ser iguais.");

    const normalizedLocation = location.trim();

    try {
      const match = await onCreate({
        tournamentId,
        teamAId,
        teamBId,
        participatingTeams: availableTeams,
        ...(matchDate ? { matchDate: new Date(matchDate).toISOString() } : {}),
        ...(normalizedLocation ? { location: normalizedLocation } : {}),
      });
      onCreated?.(match);
      onOpenChange(false);
    } catch (submitError) {
      setError(
        submitError instanceof ApiError
          ? submitError.message
          : "Nao foi possivel criar a partida. Tente novamente.",
      );
    }
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(nextOpen) => {
        if (!nextOpen) {
          setError(null);
        }
        onOpenChange(nextOpen);
      }}
    >
      <DialogContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <DialogHeader>
            <DialogTitle className="font-display">Criar partida</DialogTitle>
            <DialogDescription>
              Agende uma partida para um dos torneios do organizer.
            </DialogDescription>
          </DialogHeader>

          <div>
            <label className="mb-1.5 block text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
              Torneio
            </label>
            <Select
              value={tournamentId}
              onValueChange={handleTournamentChange}
              disabled={isSubmitting}
            >
              <SelectTrigger>
                <SelectValue placeholder="Selecione o torneio" />
              </SelectTrigger>
              <SelectContent>
                {tournaments.map((tournament) => (
                  <SelectItem key={tournament.id} value={tournament.id}>
                    {tournament.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {isLoadingTeams ? (
            <p className="text-xs text-muted-foreground">Carregando equipes do torneio…</p>
          ) : teamsHelperMessage ? (
            <p className="text-xs text-muted-foreground">{teamsHelperMessage}</p>
          ) : null}

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
                Equipe A
              </label>
              <Select
                value={teamAId}
                onValueChange={setTeamAId}
                disabled={!canSelectTeams || isSubmitting}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Selecione a equipe" />
                </SelectTrigger>
                <SelectContent>
                  {availableTeams.map((team) => (
                    <SelectItem key={team.id} value={team.id} disabled={team.id === teamBId}>
                      {team.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="mb-1.5 block text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
                Equipe B
              </label>
              <Select
                value={teamBId}
                onValueChange={setTeamBId}
                disabled={!canSelectTeams || isSubmitting}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Selecione a equipe" />
                </SelectTrigger>
                <SelectContent>
                  {availableTeams.map((team) => (
                    <SelectItem key={team.id} value={team.id} disabled={team.id === teamAId}>
                      {team.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <DatePickerField
              label="Data da partida"
              value={matchDate}
              onChange={setMatchDate}
              disabled={isSubmitting}
            />

            <div>
              <label className="mb-1.5 block text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
                Local
              </label>
              <Input
                value={location}
                onChange={(event) => setLocation(event.target.value)}
                placeholder="Ex.: Estadio Municipal"
                disabled={isSubmitting}
              />
            </div>
          </div>

          {error ? <p className="text-xs text-destructive">{error}</p> : null}

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              disabled={isSubmitting}
            >
              Cancelar
            </Button>
            <Button type="submit" disabled={!canSelectTeams || isLoadingTeams || isSubmitting}>
              {isSubmitting ? "Criando..." : "Criar partida"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
