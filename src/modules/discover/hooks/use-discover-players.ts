import { useCallback, useEffect, useMemo, useState } from "react";
import { useDiscoverPlayersQuery } from "@/modules/discover/queries/useDiscoverPlayersQuery";
import type { DiscoverPlayersParams } from "@/modules/discover/types/discover.types";
import {
  DISCOVER_INITIAL_MAX_AGE,
  DISCOVER_INITIAL_MIN_ASSISTS,
  DISCOVER_INITIAL_MIN_GOALS,
  DISCOVER_INITIAL_MIN_RATING,
  DISCOVER_MAX_AGE_SLIDER,
  DISCOVER_MAX_QUERY_LENGTH,
  DISCOVER_PAGE_SIZE,
  DISCOVER_API_MAX_PLAYERS,
} from "@/modules/discover/types/discover.types";
import type { DiscoverSort } from "@/modules/discover/types/discover.types";
import { positionsToApiParams } from "@/modules/discover/utils/discover-position.utils";
import { isDiscoverIdleState } from "@/modules/discover/utils/discover-search-criteria";
import type { BrazilianStateApi } from "@/modules/discover/types/discover-players.api.types";
import type { Position } from "@/shared/types";

const DEBOUNCE_MS = 300;

function useDebouncedValue<T>(value: T, delayMs: number): T {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const handle = window.setTimeout(() => setDebounced(value), delayMs);
    return () => window.clearTimeout(handle);
  }, [value, delayMs]);

  return debounced;
}

export function useDiscoverPlayers() {
  const [query, setQuery] = useState("");
  const [positions, setPositions] = useState<readonly Position[]>([]);
  const [minRating, setMinRating] = useState(DISCOVER_INITIAL_MIN_RATING);
  const [minGoals, setMinGoals] = useState(DISCOVER_INITIAL_MIN_GOALS);
  const [minAssists, setMinAssists] = useState(DISCOVER_INITIAL_MIN_ASSISTS);
  const [maxAge, setMaxAge] = useState(DISCOVER_INITIAL_MAX_AGE);
  const [city, setCity] = useState("");
  const [state, setState] = useState<BrazilianStateApi | "">("");
  const [onlyAvailable, setOnlyAvailable] = useState(false);
  const [onlyWithAchievements, setOnlyWithAchievements] = useState(false);
  const [sort, setSort] = useState<DiscoverSort | "">("");
  const [page, setPage] = useState(1);

  const apiParams = useMemo((): DiscoverPlayersParams => {
    const trimmedQuery = query.trim();
    const trimmedCity = city.trim();

    return {
      q: trimmedQuery.length <= DISCOVER_MAX_QUERY_LENGTH ? trimmedQuery : "",
      ...(positions.length > 0 ? { position: positionsToApiParams(positions) } : {}),
      ...(minRating > DISCOVER_INITIAL_MIN_RATING ? { minRating } : {}),
      ...(minGoals > DISCOVER_INITIAL_MIN_GOALS ? { minGoals } : {}),
      ...(minAssists > DISCOVER_INITIAL_MIN_ASSISTS ? { minAssists } : {}),
      ...(maxAge < DISCOVER_MAX_AGE_SLIDER ? { maxAge } : {}),
      ...(trimmedCity.length > 0 ? { city: trimmedCity } : {}),
      ...(state ? { state } : {}),
      ...(onlyAvailable ? { isAvailableForOffers: true } : {}),
      ...(onlyWithAchievements ? { onlyWithAchievements: true } : {}),
      ...(sort ? { sort } : {}),
    };
  }, [
    city,
    maxAge,
    minAssists,
    minGoals,
    minRating,
    onlyAvailable,
    onlyWithAchievements,
    positions,
    query,
    sort,
    state,
  ]);

  const debouncedParams = useDebouncedValue(apiParams, DEBOUNCE_MS);
  const trimmedQuery = query.trim();
  const isQueryTooLong = trimmedQuery.length > DISCOVER_MAX_QUERY_LENGTH;
  const isIdle = !isQueryTooLong && isDiscoverIdleState(debouncedParams);

  const { data, isFetching, isError, error } = useDiscoverPlayersQuery(
    isQueryTooLong ? { q: "" } : debouncedParams,
  );

  const players = data?.players ?? [];
  const total = players.length;
  const isTruncated = players.length >= DISCOVER_API_MAX_PLAYERS;

  const pageCount = Math.max(1, Math.ceil(players.length / DISCOVER_PAGE_SIZE));
  const safePage = Math.min(page, pageCount);
  const paged = players.slice(
    (safePage - 1) * DISCOVER_PAGE_SIZE,
    safePage * DISCOVER_PAGE_SIZE,
  );

  useEffect(() => {
    setPage(1);
  }, [debouncedParams]);

  const togglePosition = useCallback((position: Position) => {
    setPage(1);
    setPositions((prev) =>
      prev.includes(position) ? prev.filter((p) => p !== position) : [...prev, position],
    );
  }, []);

  const reset = useCallback(() => {
    setQuery("");
    setPositions([]);
    setMinRating(DISCOVER_INITIAL_MIN_RATING);
    setMinGoals(DISCOVER_INITIAL_MIN_GOALS);
    setMinAssists(DISCOVER_INITIAL_MIN_ASSISTS);
    setMaxAge(DISCOVER_INITIAL_MAX_AGE);
    setCity("");
    setState("");
    setOnlyAvailable(false);
    setOnlyWithAchievements(false);
    setSort("");
    setPage(1);
  }, []);

  const isLoading = !isQueryTooLong && !isIdle && isFetching;
  const showEmpty = !isQueryTooLong && !isIdle && !isLoading && !isError && total === 0;

  const errorMessage = isQueryTooLong
    ? `Use no máximo ${DISCOVER_MAX_QUERY_LENGTH} caracteres na busca.`
    : error instanceof Error
      ? error.message
      : isError
        ? "Não foi possível buscar jogadores. Tente novamente."
        : null;

  return {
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
    page: safePage,
    setPage,
    pageCount,
    total,
    isTruncated,
    playersCount: players.length,
    paged,
    reset,
    isLoading,
    showEmpty,
    showIdle: isIdle,
    errorMessage,
    isQueryTooLong,
  };
}
