import { DiscoverCoachCard } from "@/modules/discover/components/discover-coach-card";
import { DiscoverEmptyState } from "@/modules/discover/components/discover-empty-state";
import { DiscoverPagination } from "@/modules/discover/components/discover-pagination";
import { DiscoverPlayerCard } from "@/modules/discover/components/discover-player-card";
import { DiscoverTeamCard } from "@/modules/discover/components/discover-team-card";
import { DiscoverTournamentCard } from "@/modules/discover/components/discover-tournament-card";
import type { DiscoverPlayer, DiscoverTab } from "@/modules/discover/types/discover.types";
import type {
  GlobalSearchCoach,
  GlobalSearchTeam,
  GlobalSearchTournament,
} from "@/modules/global-search/types/global-search.types";

type DiscoverEntityResultsGridProps = {
  readonly activeTab: DiscoverTab;
  readonly players: readonly DiscoverPlayer[];
  readonly coaches: readonly GlobalSearchCoach[];
  readonly teams: readonly GlobalSearchTeam[];
  readonly tournaments: readonly GlobalSearchTournament[];
  readonly page: number;
  readonly pageCount: number;
  readonly isLoading: boolean;
  readonly showEmpty: boolean;
  readonly showIdle: boolean;
  readonly errorMessage: string | null;
  readonly onPageChange: (page: number) => void;
  readonly onReset: () => void;
};

export function DiscoverEntityResultsGrid({
  activeTab,
  players,
  coaches,
  teams,
  tournaments,
  page,
  pageCount,
  isLoading,
  showEmpty,
  showIdle,
  errorMessage,
  onPageChange,
  onReset,
}: DiscoverEntityResultsGridProps) {
  if (errorMessage) {
    return (
      <DiscoverEmptyState
        variant="error"
        tab={activeTab}
        message={errorMessage}
        onReset={onReset}
      />
    );
  }

  if (showIdle) {
    return <DiscoverEmptyState variant="idle" tab={activeTab} />;
  }

  if (isLoading) {
    return <DiscoverEmptyState variant="loading" tab={activeTab} />;
  }

  if (showEmpty) {
    return <DiscoverEmptyState variant="empty" tab={activeTab} onReset={onReset} />;
  }

  if (activeTab === "players") {
    return (
      <>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {players.map((player) => (
            <DiscoverPlayerCard key={player.id} player={player} />
          ))}
        </div>
        <DiscoverPagination page={page} pageCount={pageCount} onPageChange={onPageChange} />
      </>
    );
  }

  const gridClassName = "grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3";

  if (activeTab === "coaches") {
    return (
      <div className={gridClassName}>
        {coaches.map((coach) => (
          <DiscoverCoachCard key={coach.id} coach={coach} />
        ))}
      </div>
    );
  }

  if (activeTab === "teams") {
    return (
      <div className={gridClassName}>
        {teams.map((team) => (
          <DiscoverTeamCard key={team.id} team={team} />
        ))}
      </div>
    );
  }

  return (
    <div className={gridClassName}>
      {tournaments.map((tournament) => (
        <DiscoverTournamentCard key={tournament.id} tournament={tournament} />
      ))}
    </div>
  );
}
