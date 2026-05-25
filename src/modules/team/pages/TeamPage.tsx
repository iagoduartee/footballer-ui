import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { LogOut, Trophy, Calendar, User as UserIcon } from "lucide-react";
import { TeamCrest } from "@/components/TeamCrest";
import { MembersTable } from "@/components/MembersTable";
import { Button } from "@/shared/components/ui/button";
import { useAuth } from "@/core/auth/AuthContext";
import { useTeamPageData } from "@/modules/team/hooks/useTeamPageData";
import { removeCoachTeamPlayer } from "@/modules/team/services/coach-my-team.service";

export function TeamPage() {
  const navigate = useNavigate();
  const { role } = useAuth();
  const [confirming, setConfirming] = useState(false);
  const { data: team, isLoading, error, refetch } = useTeamPageData();
  const [removingPlayerId, setRemovingPlayerId] = useState<string | null>(null);
  const [removeError, setRemoveError] = useState<string | null>(null);

  const isCoach = role === "coach";

  const handleLeave = () => {
    if (!confirming) {
      setConfirming(true);
      return;
    }
    navigate("/");
  };

  const handleRemovePlayer = async (rosterPlayerId: string) => {
    setRemoveError(null);
    setRemovingPlayerId(rosterPlayerId);
    try {
      await removeCoachTeamPlayer(rosterPlayerId);
      await refetch();
    } catch (e) {
      setRemoveError(e instanceof Error ? e.message : "Nao foi possivel remover o jogador.");
    } finally {
      setRemovingPlayerId(null);
    }
  };

  if (isLoading) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="rounded-xl border border-border bg-card p-6 text-sm text-muted-foreground">
          Carregando time...
        </div>
      </div>
    );
  }

  if (error || !team) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="rounded-xl border border-destructive/30 bg-destructive/5 p-6 text-sm text-destructive">
          {error ?? "Nao foi possivel carregar o time."}
        </div>
      </div>
    );
  }

  const shortName = team.name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase() ?? "")
    .join("");

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
      <div className="mb-6 overflow-hidden rounded-xl border border-border bg-card">
        <div className="pitch-stripes h-16 w-full opacity-50" />
        <div className="flex flex-wrap items-end justify-between gap-4 p-5 pt-0">
          <div className="-mt-10 flex items-end gap-4">
            <TeamCrest short={shortName || "TM"} size="xl" className="ring-4 ring-card" />
            <div>
              <h1 className="font-display text-3xl font-bold leading-tight sm:text-4xl">
                {team.name}
              </h1>
              <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground">
                <span className="inline-flex items-center gap-1.5">
                  <UserIcon className="h-3.5 w-3.5" />
                  Tecnico {team.coach.user.name}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5" />
                  Criado em {new Date(team.owner.createdAt).toLocaleDateString("pt-BR")}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Trophy className="h-3.5 w-3.5" />
                  {team.players.length} jogadores
                </span>
              </div>
            </div>
          </div>

          {!isCoach && (
            <Button
              variant="outline"
              onClick={handleLeave}
              className="border-destructive/40 text-destructive hover:bg-destructive/10 hover:text-destructive"
            >
              <LogOut className="mr-2 h-4 w-4" />
              {confirming ? "Clique novamente para confirmar" : "Sair do time"}
            </Button>
          )}
        </div>
      </div>

      <div className="mb-3 flex items-center justify-between">
        <h2 className="font-display text-lg font-semibold uppercase tracking-wider">Elenco</h2>
        <span className="text-xs text-muted-foreground">
          Dono: <span className="font-medium text-foreground">{team.owner.name}</span>
        </span>
      </div>
      {removeError && (
        <div className="mb-3 rounded-lg border border-destructive/30 bg-destructive/5 px-3 py-2 text-sm text-destructive">
          {removeError}
        </div>
      )}
      <MembersTable
        members={team.players}
        onRemovePlayer={isCoach ? handleRemovePlayer : undefined}
        removingPlayerId={removingPlayerId}
      />
    </div>
  );
}
