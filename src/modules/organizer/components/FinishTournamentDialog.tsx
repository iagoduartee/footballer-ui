import { useMemo, useState } from "react";
import { Loader2, Star, Trophy } from "lucide-react";
import { Button } from "@/shared/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/shared/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/shared/components/ui/select";
import type { ParticipatingTeam } from "@/modules/organizer/types/organizer.types";
import type { TournamentHubRankingEntry } from "@/modules/tournament-hub/types/tournament-hub.types";
import type { TournamentPlayerParticipant } from "@/modules/tournament-hub/types/tournament-award.types";
import {
  formatTournamentAwardStatLabel,
  TOURNAMENT_AWARD_CATALOG,
} from "@/shared/constants/tournament-award-catalog";

type FinishTournamentDialogProps = {
  readonly open: boolean;
  readonly onOpenChange: (open: boolean) => void;
  readonly tournamentName: string;
  readonly teams: readonly ParticipatingTeam[];
  readonly participants: readonly TournamentPlayerParticipant[];
  readonly topScorer: TournamentHubRankingEntry | null;
  readonly topAssist: TournamentHubRankingEntry | null;
  readonly isLoadingPreview?: boolean;
  readonly onConfirm: (input: {
    championTeamId: string;
    bestPlayerId: string;
  }) => Promise<void>;
  readonly isSubmitting?: boolean;
};

type PreviewAwardProps = {
  readonly icon: React.ComponentType<{ className?: string }>;
  readonly label: string;
  readonly playerName: string;
  readonly teamName: string;
  readonly statLabel?: string | null;
};

function PreviewAwardCard({
  icon: Icon,
  label,
  playerName,
  teamName,
  statLabel,
}: PreviewAwardProps) {
  return (
    <div className="rounded-xl border border-primary/25 bg-primary/10 p-3">
      <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-primary/80">
        <Icon className="h-3 w-3" aria-hidden />
        {label}
      </div>
      <p className="mt-2 font-display text-base font-extrabold">{playerName}</p>
      <p className="text-xs text-muted-foreground">{teamName}</p>
      {statLabel ? <p className="mt-1 text-xs font-semibold text-foreground">{statLabel}</p> : null}
    </div>
  );
}

export function FinishTournamentDialog({
  open,
  onOpenChange,
  tournamentName,
  teams,
  participants,
  topScorer,
  topAssist,
  isLoadingPreview = false,
  onConfirm,
  isSubmitting = false,
}: FinishTournamentDialogProps) {
  const [championTeamId, setChampionTeamId] = useState("");
  const [bestPlayerId, setBestPlayerId] = useState("");

  const participantsByTeam = useMemo(() => {
    const groups = new Map<string, { teamName: string; players: TournamentPlayerParticipant[] }>();
    for (const participant of participants) {
      const existing = groups.get(participant.teamId);
      if (existing) {
        existing.players.push(participant);
        continue;
      }
      groups.set(participant.teamId, {
        teamName: participant.teamName,
        players: [participant],
      });
    }
    return [...groups.values()].sort((a, b) => a.teamName.localeCompare(b.teamName));
  }, [participants]);

  const handleOpenChange = (nextOpen: boolean) => {
    if (!nextOpen) {
      setChampionTeamId("");
      setBestPlayerId("");
    }
    onOpenChange(nextOpen);
  };

  const canSubmit = Boolean(championTeamId && bestPlayerId && !isSubmitting);

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 font-display">
            <Trophy className="h-5 w-5 text-primary" aria-hidden />
            Encerrar campeonato
          </DialogTitle>
          <DialogDescription>
            Encerre oficialmente <span className="font-medium text-foreground">{tournamentName}</span>{" "}
            com reconhecimento dos destaques da competição.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-5">
          <div className="space-y-2">
            <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Campeão
            </label>
            <Select value={championTeamId} onValueChange={setChampionTeamId}>
              <SelectTrigger>
                <SelectValue placeholder="Escolha o time campeão" />
              </SelectTrigger>
              <SelectContent>
                {teams.map((team) => (
                  <SelectItem key={team.id} value={team.id}>
                    {team.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <label className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              <TOURNAMENT_AWARD_CATALOG.BEST_PLAYER.icon className="h-3.5 w-3.5 text-warning" aria-hidden />
              {TOURNAMENT_AWARD_CATALOG.BEST_PLAYER.label}
            </label>
            <Select value={bestPlayerId} onValueChange={setBestPlayerId}>
              <SelectTrigger>
                <SelectValue placeholder="Escolha o craque do campeonato" />
              </SelectTrigger>
              <SelectContent>
                {participantsByTeam.length === 0 ? (
                  <SelectItem value="none" disabled>
                    Nenhum jogador disputou partidas finalizadas
                  </SelectItem>
                ) : (
                  participantsByTeam.map((group) => (
                    <SelectGroup key={group.teamName}>
                      <SelectLabel>{group.teamName}</SelectLabel>
                      {group.players.map((player) => (
                        <SelectItem key={player.playerId} value={player.playerId}>
                          {player.playerName}
                        </SelectItem>
                      ))}
                    </SelectGroup>
                  ))
                )}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Premiações automáticas
            </p>
            {isLoadingPreview ? (
              <div className="flex items-center justify-center rounded-xl border border-dashed border-border py-8">
                <Loader2 className="h-5 w-5 animate-spin text-primary" aria-hidden />
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {topScorer ? (
                  <PreviewAwardCard
                    icon={TOURNAMENT_AWARD_CATALOG.TOP_SCORER.icon}
                    label={TOURNAMENT_AWARD_CATALOG.TOP_SCORER.label}
                    playerName={topScorer.playerName}
                    teamName={topScorer.teamName}
                    statLabel={formatTournamentAwardStatLabel("TOP_SCORER", topScorer.value)}
                  />
                ) : (
                  <div className="rounded-xl border border-dashed border-border p-3 text-xs text-muted-foreground">
                    Nenhum artilheiro elegível neste campeonato.
                  </div>
                )}
                {topAssist ? (
                  <PreviewAwardCard
                    icon={TOURNAMENT_AWARD_CATALOG.TOP_ASSIST.icon}
                    label={TOURNAMENT_AWARD_CATALOG.TOP_ASSIST.label}
                    playerName={topAssist.playerName}
                    teamName={topAssist.teamName}
                    statLabel={formatTournamentAwardStatLabel("TOP_ASSIST", topAssist.value)}
                  />
                ) : (
                  <div className="rounded-xl border border-dashed border-border p-3 text-xs text-muted-foreground">
                    Nenhum líder de assistências elegível neste campeonato.
                  </div>
                )}
              </div>
            )}
            <p className="text-[11px] text-muted-foreground">
              Artilheiro e garçom são calculados automaticamente com base nas estatísticas do
              campeonato.
            </p>
          </div>
        </div>

        <DialogFooter className="gap-2 sm:gap-0">
          <Button variant="outline" onClick={() => handleOpenChange(false)} disabled={isSubmitting}>
            Cancelar
          </Button>
          <Button
            disabled={!canSubmit}
            onClick={async () => {
              await onConfirm({ championTeamId, bestPlayerId });
              handleOpenChange(false);
            }}
          >
            {isSubmitting ? (
              <>
                <Loader2 className="mr-1 h-4 w-4 animate-spin" aria-hidden />
                Encerrando…
              </>
            ) : (
              <>
                <Star className="mr-1 h-4 w-4" aria-hidden />
                Confirmar encerramento
              </>
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
