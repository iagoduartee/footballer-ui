import { useId } from "react";
import { Search } from "lucide-react";
import { useIsMobile } from "@/hooks/use-mobile";
import { GlobalSearchDropdown } from "@/modules/global-search/components/global-search-dropdown";
import {
  globalSearchInputClass,
  globalSearchInputShellClass,
} from "@/modules/global-search/components/global-search-styles";
import { useGlobalSearch } from "@/modules/global-search/hooks/use-global-search";
import { cn } from "@/shared/utils";

type GlobalSearchBarProps = {
  readonly className?: string;
};

export function GlobalSearchBar({ className }: GlobalSearchBarProps) {
  const isMobile = useIsMobile();
  const listId = useId();
  const {
    containerRef,
    inputRef,
    query,
    setQuery,
    results,
    flatItems,
    activeIdx,
    setActiveIdx,
    isLoading,
    showDropdown,
    isPanelOpen,
    setIsPanelOpen,
    showEmpty,
    handleSelect,
    handleInputKeyDown,
    dismissPanel,
  } = useGlobalSearch();

  return (
    <div ref={containerRef} className={cn("relative w-full", className)}>
      <div className={globalSearchInputShellClass(isPanelOpen)}>
        <Search className="pointer-events-none absolute left-3 h-4 w-4 text-muted-foreground" aria-hidden />
        <input
          ref={inputRef}
          type="search"
          role="combobox"
          aria-expanded={showDropdown}
          aria-controls={showDropdown ? listId : undefined}
          aria-autocomplete="list"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setIsPanelOpen(true);
          }}
          onFocus={() => setIsPanelOpen(true)}
          onKeyDown={handleInputKeyDown}
          placeholder={isMobile ? "Buscar…" : "Buscar jogadores, técnicos, times…"}
          className={globalSearchInputClass}
        />
        <kbd className="absolute right-2 hidden h-6 items-center gap-0.5 rounded-md border border-border bg-muted/60 px-1.5 font-mono text-[10px] font-semibold text-muted-foreground sm:inline-flex">
          ⌘K
        </kbd>
      </div>
      {showDropdown && (
        <GlobalSearchDropdown
          listId={listId}
          query={query}
          results={results}
          flatItems={flatItems}
          activeIdx={activeIdx}
          onActiveIdxChange={setActiveIdx}
          isLoading={isLoading}
          showEmpty={showEmpty}
          onSelect={handleSelect}
          onAdvancedSearch={dismissPanel}
        />
      )}
    </div>
  );
}
