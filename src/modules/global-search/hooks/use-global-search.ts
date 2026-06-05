import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useGlobalSearchQuery } from "@/modules/global-search/queries/useGlobalSearchQuery";
import {
  hasGlobalSearchResults,
} from "@/modules/global-search/services/global-search.service";
import type {
  GlobalSearchItem,
  GlobalSearchResults,
} from "@/modules/global-search/types/global-search.types";
import { flattenGlobalSearchResults } from "@/modules/global-search/utils/flatten-global-search-results";
import { getGlobalSearchItemPath } from "@/modules/global-search/utils/global-search-navigation";

const DEBOUNCE_MS = 300;

const EMPTY_RESULTS: GlobalSearchResults = {
  players: [],
  teams: [],
  coaches: [],
  tournaments: [],
};

function useDebouncedValue(value: string, delayMs: number): string {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const handle = window.setTimeout(() => setDebounced(value), delayMs);
    return () => window.clearTimeout(handle);
  }, [value, delayMs]);

  return debounced;
}

export function useGlobalSearch() {
  const navigate = useNavigate();
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [isPanelOpen, setIsPanelOpen] = useState(false);
  const [activeIdx, setActiveIdx] = useState(0);

  const debouncedQuery = useDebouncedValue(query, DEBOUNCE_MS);
  const trimmedQuery = query.trim();
  const showDropdown = isPanelOpen && trimmedQuery.length > 0;

  const { data, isFetching, isError } = useGlobalSearchQuery(debouncedQuery);
  const results = isError || !debouncedQuery.trim() ? EMPTY_RESULTS : (data ?? EMPTY_RESULTS);

  const flatItems = useMemo(() => flattenGlobalSearchResults(results), [results]);

  const dismissPanel = useCallback(() => {
    setIsPanelOpen(false);
  }, []);

  const closeAfterSelect = useCallback(() => {
    setQuery("");
    setIsPanelOpen(false);
    setActiveIdx(0);
  }, []);

  const handleSelect = useCallback(
    (item: GlobalSearchItem) => {
      navigate(getGlobalSearchItemPath(item));
      closeAfterSelect();
    },
    [closeAfterSelect, navigate],
  );

  useEffect(() => {
    setActiveIdx(0);
  }, [debouncedQuery, results]);

  useEffect(() => {
    if (!showDropdown) return;

    const handlePointerDown = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Node)) return;
      if (containerRef.current?.contains(target)) return;
      dismissPanel();
    };

    document.addEventListener("mousedown", handlePointerDown);
    return () => document.removeEventListener("mousedown", handlePointerDown);
  }, [dismissPanel, showDropdown]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        inputRef.current?.focus();
        setIsPanelOpen(true);
      }
      if (e.key === "Escape") {
        setIsPanelOpen(false);
      }
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  const handleInputKeyDown = useCallback(
    (event: React.KeyboardEvent<HTMLInputElement>) => {
      if (!showDropdown) return;

      if (event.key === "ArrowDown") {
        event.preventDefault();
        setActiveIdx((i) => Math.min(i + 1, Math.max(flatItems.length - 1, 0)));
      } else if (event.key === "ArrowUp") {
        event.preventDefault();
        setActiveIdx((i) => Math.max(i - 1, 0));
      } else if (event.key === "Enter") {
        const item = flatItems[activeIdx];
        if (item) {
          event.preventDefault();
          handleSelect(item);
        }
      } else if (event.key === "Escape") {
        event.preventDefault();
        dismissPanel();
      }
    },
    [activeIdx, dismissPanel, flatItems, handleSelect, showDropdown],
  );

  const hasResults = hasGlobalSearchResults(results);
  const isDebouncing = trimmedQuery.length > 0 && debouncedQuery !== trimmedQuery;
  const isLoading = isDebouncing || isFetching;
  const showEmpty = showDropdown && !isLoading && !hasResults && debouncedQuery.trim().length > 0;

  return {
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
  };
}
