import type { ReactNode } from "react";
import { Shield, Trophy, User, Users } from "lucide-react";
import { CoachSearchResultRow } from "@/modules/global-search/components/results/coach-search-result-row";
import { PlayerSearchResultRow } from "@/modules/global-search/components/results/player-search-result-row";
import { TeamSearchResultRow } from "@/modules/global-search/components/results/team-search-result-row";
import { TournamentSearchResultRow } from "@/modules/global-search/components/results/tournament-search-result-row";
import { GlobalSearchEmpty } from "@/modules/global-search/components/global-search-empty";
import { GlobalSearchFooter } from "@/modules/global-search/components/global-search-footer";
import { GlobalSearchSection } from "@/modules/global-search/components/global-search-section";
import { GlobalSearchSkeleton } from "@/modules/global-search/components/global-search-skeleton";
import {
  globalSearchPanelClass,
  globalSearchPanelGradientStyle,
  globalSearchRowClass,
  globalSearchScrollAreaClass,
} from "@/modules/global-search/components/global-search-styles";
import { indexOfGlobalSearchItem } from "@/modules/global-search/utils/flatten-global-search-results";
import type {
  GlobalSearchItem,
  GlobalSearchResults,
} from "@/modules/global-search/types/global-search.types";

type GlobalSearchDropdownProps = {
  readonly query: string;
  readonly results: GlobalSearchResults;
  readonly flatItems: readonly GlobalSearchItem[];
  readonly activeIdx: number;
  readonly onActiveIdxChange: (index: number) => void;
  readonly isLoading: boolean;
  readonly showEmpty: boolean;
  readonly onSelect: (item: GlobalSearchItem) => void;
  readonly onAdvancedSearch?: () => void;
  readonly listId: string;
};

type SearchResultButtonProps = {
  readonly active: boolean;
  readonly onHover: () => void;
  readonly onClick: () => void;
  readonly children: ReactNode;
};

function SearchResultButton({ active, onHover, onClick, children }: SearchResultButtonProps) {
  return (
    <li>
      <button
        type="button"
        onMouseMove={onHover}
        onClick={onClick}
        className={globalSearchRowClass(active)}
      >
        {children}
      </button>
    </li>
  );
}

export function GlobalSearchDropdown({
  query,
  results,
  flatItems,
  activeIdx,
  onActiveIdxChange,
  isLoading,
  showEmpty,
  onSelect,
  onAdvancedSearch,
  listId,
}: GlobalSearchDropdownProps) {
  const indexOf = (item: GlobalSearchItem) => indexOfGlobalSearchItem(flatItems, item);

  return (
    <div className={globalSearchPanelClass} role="listbox" id={listId} aria-live="polite">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px"
        style={globalSearchPanelGradientStyle}
      />
      <div className={globalSearchScrollAreaClass}>
        {isLoading ? (
          <GlobalSearchSkeleton />
        ) : showEmpty ? (
          <GlobalSearchEmpty query={query} />
        ) : (
          <div className="py-1.5">
            {results.players.length > 0 && (
              <GlobalSearchSection label="Jogadores" icon={User} count={results.players.length}>
                {results.players.map((player) => {
                  const idx = indexOf(player);
                  return (
                    <SearchResultButton
                      key={player.id}
                      active={activeIdx === idx}
                      onHover={() => onActiveIdxChange(idx)}
                      onClick={() => onSelect(player)}
                    >
                      <PlayerSearchResultRow player={player} />
                    </SearchResultButton>
                  );
                })}
              </GlobalSearchSection>
            )}
            {results.coaches.length > 0 && (
              <GlobalSearchSection label="Técnicos" icon={Shield} count={results.coaches.length}>
                {results.coaches.map((coach) => {
                  const idx = indexOf(coach);
                  return (
                    <SearchResultButton
                      key={coach.id}
                      active={activeIdx === idx}
                      onHover={() => onActiveIdxChange(idx)}
                      onClick={() => onSelect(coach)}
                    >
                      <CoachSearchResultRow coach={coach} />
                    </SearchResultButton>
                  );
                })}
              </GlobalSearchSection>
            )}
            {results.teams.length > 0 && (
              <GlobalSearchSection label="Times" icon={Users} count={results.teams.length}>
                {results.teams.map((team) => {
                  const idx = indexOf(team);
                  return (
                    <SearchResultButton
                      key={team.id}
                      active={activeIdx === idx}
                      onHover={() => onActiveIdxChange(idx)}
                      onClick={() => onSelect(team)}
                    >
                      <TeamSearchResultRow team={team} />
                    </SearchResultButton>
                  );
                })}
              </GlobalSearchSection>
            )}
            {results.tournaments.length > 0 && (
              <GlobalSearchSection
                label="Campeonatos"
                icon={Trophy}
                count={results.tournaments.length}
              >
                {results.tournaments.map((tournament) => {
                  const idx = indexOf(tournament);
                  return (
                    <SearchResultButton
                      key={tournament.id}
                      active={activeIdx === idx}
                      onHover={() => onActiveIdxChange(idx)}
                      onClick={() => onSelect(tournament)}
                    >
                      <TournamentSearchResultRow tournament={tournament} />
                    </SearchResultButton>
                  );
                })}
              </GlobalSearchSection>
            )}
          </div>
        )}
      </div>
      <GlobalSearchFooter onAdvancedSearch={onAdvancedSearch} />
    </div>
  );
}
