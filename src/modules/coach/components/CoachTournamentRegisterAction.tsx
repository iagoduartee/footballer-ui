import { useState } from "react";
import { Calendar, MapPin, Trophy } from "lucide-react";
import { ApiError } from "@/core/api/errors";
import { Button } from "@/shared/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/shared/components/ui/dialog";
import { formatMatchDate } from "@/shared/utils";
import { RegistrationBadge } from "@/modules/coach/components/ChampionshipStatusBadge";
import { useCoachTeamRegistrations } from "@/modules/coach/hooks/useCoachTeamRegistrations";
import { useTeamPageData } from "@/modules/team/hooks/useTeamPageData";

export type CoachTournamentRegisterTarget = {
  readonly id: string;
  readonly name: string;
  readonly city: string;
  readonly state: string;
  readonly startDate: string;
  readonly endDate: string;
};

type CoachTournamentRegisterActionProps = {
  readonly tournament: CoachTournamentRegisterTarget;
  readonly size?: "default" | "sm";
  readonly onFeedback?: (feedback: {
    variant: "success" | "error";
    title: string;
    description?: string;
  }) => void;
};

export function CoachTournamentRegisterAction({
  tournament,
  size = "sm",
  onFeedback,
}: CoachTournamentRegisterActionProps) {
  const { data: team } = useTeamPageData();
  const teamName = team?.name ?? "Meu time";
  const { registrationsByTournamentId, register, isRegistering } = useCoachTeamRegistrations();
  const [confirmOpen, setConfirmOpen] = useState(false);

  const registration = registrationsByTournamentId[tournament.id];

  const handleRegister = async () => {
    try {
      await register(tournament.id);
      onFeedback?.({
        variant: "success",
        title: "Inscricao enviada",
        description: `${teamName} solicitou participacao no campeonato ${tournament.name}. Aguarde aprovacao do organizador.`,
      });
      setConfirmOpen(false);
    } catch (error) {
      const description =
        error instanceof ApiError
          ? error.message
          : "Nao foi possivel enviar a inscricao. Tente novamente.";
      onFeedback?.({
        variant: "error",
        title: "Falha ao inscrever equipe",
        description,
      });
    }
  };

  return (
    <>
      <div className="inline-flex items-center gap-2">
        {registration ? <RegistrationBadge status={registration} /> : null}
        <Button
          size={size}
          onClick={() => setConfirmOpen(true)}
          disabled={Boolean(registration)}
        >
          {registration ? "Inscrito" : "Inscrever equipe"}
        </Button>
      </div>

      <Dialog open={confirmOpen} onOpenChange={setConfirmOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Inscrever equipe</DialogTitle>
            <DialogDescription>Deseja inscrever sua equipe neste campeonato?</DialogDescription>
          </DialogHeader>
          <div className="rounded-md border border-border bg-muted/30 p-3 text-sm">
            <div className="flex items-center gap-2 font-semibold">
              <Trophy className="h-4 w-4 text-primary" aria-hidden />
              {tournament.name}
            </div>
            <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-1">
                <MapPin className="h-3 w-3" aria-hidden />
                {tournament.city}, {tournament.state}
              </span>
              <span className="inline-flex items-center gap-1">
                <Calendar className="h-3 w-3" aria-hidden />
                {formatMatchDate(tournament.startDate)} - {formatMatchDate(tournament.endDate)}
              </span>
            </div>
            <div className="mt-2 text-xs text-muted-foreground">
              Inscrevendo como <span className="font-semibold text-foreground">{teamName}</span>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setConfirmOpen(false)}>
              Cancelar
            </Button>
            <Button onClick={handleRegister} disabled={isRegistering}>
              {isRegistering ? "Inscrevendo..." : "Inscrever equipe"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
