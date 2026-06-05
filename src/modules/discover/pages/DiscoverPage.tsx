import { DiscoverEntityResultsGrid } from "@/modules/discover/components/discover-entity-results-grid";
import { DiscoverFiltersSidebar } from "@/modules/discover/components/discover-filters-sidebar";
import { DiscoverPageHeader } from "@/modules/discover/components/discover-page-header";
import { DiscoverTabs } from "@/modules/discover/components/discover-tabs";
import { useDiscoverPage } from "@/modules/discover/hooks/use-discover-page";
import { cn } from "@/shared/utils";

export function DiscoverPage() {
  const {
    activeTab,
    setActiveTab,
    counts,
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
    pagedPlayers,
    coaches,
    teams,
    tournaments,
    reset,
    isLoading,
    showEmpty,
    showIdle,
    errorMessage,
  } = useDiscoverPage();

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
      <DiscoverPageHeader
        activeTab={activeTab}
        query={query}
        sort={sort}
        onQueryChange={setQuery}
        onSortChange={setSort}
      />

      <DiscoverTabs activeTab={activeTab} counts={counts} onTabChange={setActiveTab} />

      <div
        className={cn(
          "mt-6 grid grid-cols-1 gap-6",
          activeTab === "players" && "lg:grid-cols-[280px_1fr]",
        )}
      >
        {activeTab === "players" ? (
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
        ) : null}

        <section>
          <DiscoverEntityResultsGrid
            activeTab={activeTab}
            players={pagedPlayers}
            coaches={coaches}
            teams={teams}
            tournaments={tournaments}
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
