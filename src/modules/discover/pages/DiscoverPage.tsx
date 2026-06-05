import { DiscoverFiltersSidebar } from "@/modules/discover/components/discover-filters-sidebar";
import { DiscoverPageHeader } from "@/modules/discover/components/discover-page-header";
import { DiscoverResultsGrid } from "@/modules/discover/components/discover-results-grid";
import { useDiscoverPlayers } from "@/modules/discover/hooks/use-discover-players";

export function DiscoverPage() {
  const {
    query,
    setQuery,
    positions,
    togglePosition,
    minRating,
    setMinRating,
    minGoals,
    setMinGoals,
    minAssists,
    setMinAssists,
    maxAge,
    setMaxAge,
    city,
    setCity,
    state,
    setState,
    onlyAvailable,
    setOnlyAvailable,
    onlyWithAchievements,
    setOnlyWithAchievements,
    sort,
    setSort,
    page,
    setPage,
    pageCount,
    total,
    isTruncated,
    playersCount,
    paged,
    reset,
    isLoading,
    showEmpty,
    showIdle,
    errorMessage,
  } = useDiscoverPlayers();

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
      <DiscoverPageHeader
        total={total}
        isTruncated={isTruncated}
        playersCount={playersCount}
        query={query}
        sort={sort}
        onQueryChange={setQuery}
        onSortChange={setSort}
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[280px_1fr]">
        <DiscoverFiltersSidebar
          positions={positions}
          minRating={minRating}
          minGoals={minGoals}
          minAssists={minAssists}
          maxAge={maxAge}
          city={city}
          state={state}
          onlyAvailable={onlyAvailable}
          onlyWithAchievements={onlyWithAchievements}
          onTogglePosition={togglePosition}
          onMinRatingChange={setMinRating}
          onMinGoalsChange={setMinGoals}
          onMinAssistsChange={setMinAssists}
          onMaxAgeChange={setMaxAge}
          onCityChange={setCity}
          onStateChange={setState}
          onOnlyAvailableChange={setOnlyAvailable}
          onOnlyWithAchievementsChange={setOnlyWithAchievements}
          onReset={reset}
        />

        <section>
          <DiscoverResultsGrid
            players={paged}
            page={page}
            pageCount={pageCount}
            isLoading={isLoading}
            showEmpty={showEmpty}
            showIdle={showIdle}
            errorMessage={errorMessage}
            onPageChange={setPage}
            onReset={reset}
          />
        </section>
      </div>
    </div>
  );
}
