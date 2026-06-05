import { DiscoverEmptyState } from "@/modules/discover/components/discover-empty-state";
import { DiscoverPagination } from "@/modules/discover/components/discover-pagination";
import { DiscoverPlayerCard } from "@/modules/discover/components/discover-player-card";
import type { DiscoverPlayer } from "@/modules/discover/types/discover.types";

type DiscoverResultsGridProps = {
  readonly players: readonly DiscoverPlayer[];
  readonly page: number;
  readonly pageCount: number;
  readonly isLoading: boolean;
  readonly showEmpty: boolean;
  readonly showIdle: boolean;
  readonly errorMessage: string | null;
  readonly onPageChange: (page: number) => void;
  readonly onReset: () => void;
};

export function DiscoverResultsGrid({
  players,
  page,
  pageCount,
  isLoading,
  showEmpty,
  showIdle,
  errorMessage,
  onPageChange,
  onReset,
}: DiscoverResultsGridProps) {
  if (errorMessage) {
    return <DiscoverEmptyState variant="error" message={errorMessage} onReset={onReset} />;
  }

  if (showIdle) {
    return <DiscoverEmptyState variant="idle" />;
  }

  if (isLoading) {
    return <DiscoverEmptyState variant="loading" />;
  }

  if (showEmpty) {
    return <DiscoverEmptyState variant="empty" onReset={onReset} />;
  }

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
