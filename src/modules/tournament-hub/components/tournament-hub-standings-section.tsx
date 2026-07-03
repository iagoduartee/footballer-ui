import { Loader2, Trophy } from "lucide-react";
import { StandingsTable } from "@/modules/organizer/components/StandingsTable";
import type { TournamentStandingRow } from "@/modules/organizer/utils/league-tournament.utils";
import { TournamentHubSectionHeader } from "@/modules/tournament-hub/components/tournament-hub-section-header";
import { TournamentHubEmptyState } from "@/modules/tournament-hub/components/tournament-hub-empty-state";

type TournamentHubStandingsSectionProps = {
  readonly standings: readonly TournamentStandingRow[] | undefined;
  readonly isLoading: boolean;
};

export function TournamentHubStandingsSection({
  standings,
  isLoading,
}: TournamentHubStandingsSectionProps) {
  return (
    <section>
      <TournamentHubSectionHeader
        icon={Trophy}
        title="Classificação"
        subtitle="Tabela oficial da competição"
      />
      {isLoading ? (
        <div className="flex items-center justify-center rounded-xl border border-border bg-card/40 py-12">
          <Loader2 className="h-6 w-6 animate-spin text-primary" aria-hidden />
        </div>
      ) : standings?.length ? (
        <StandingsTable rows={standings} showBadges />
      ) : (
        <TournamentHubEmptyState text="A classificação aparecerá após as primeiras partidas finalizadas." />
      )}
    </section>
  );
}
