import { Loader2, Trophy } from "lucide-react";
import { TournamentAwardCard } from "@/modules/tournament-hub/components/tournament-award-card";
import { TournamentHubSectionHeader } from "@/modules/tournament-hub/components/tournament-hub-section-header";
import type { TournamentAward } from "@/modules/tournament-hub/types/tournament-award.types";
import type { TournamentHubDetail } from "@/modules/tournament-hub/types/tournament-hub.types";

type TournamentHubAwardsSectionProps = {
  readonly tournament: TournamentHubDetail;
  readonly awards: readonly TournamentAward[] | undefined;
  readonly isLoading: boolean;
};

export function TournamentHubAwardsSection({
  tournament,
  awards,
  isLoading,
}: TournamentHubAwardsSectionProps) {
  if (tournament.status !== "Finished") {
    return null;
  }

  return (
    <section className="mt-6">
      <TournamentHubSectionHeader
        icon={Trophy}
        title="Reconhecimentos"
        subtitle="Premiações oficiais do campeonato"
      />

      {isLoading ? (
        <div className="flex items-center justify-center rounded-2xl border border-border bg-card/40 py-10">
          <Loader2 className="h-6 w-6 animate-spin text-primary" aria-hidden />
        </div>
      ) : !awards?.length ? (
        <div className="rounded-2xl border border-dashed border-border bg-card/40 p-6 text-center text-xs text-muted-foreground">
          Nenhuma premiação registrada para este campeonato.
        </div>
      ) : (
        <div className="space-y-4">
          {tournament.championTeamName ? (
            <div className="rounded-2xl border border-primary/40 bg-primary/15 px-4 py-3 backdrop-blur">
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary/80">
                🏆 Campeão
              </p>
              <p className="mt-1 font-display text-xl font-extrabold">{tournament.championTeamName}</p>
            </div>
          ) : null}

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {awards.map((award) => (
              <TournamentAwardCard
                key={award.id}
                type={award.type}
                playerId={award.playerId}
                playerName={award.playerName}
                teamName={award.teamName}
                statValue={award.statValue}
              />
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
