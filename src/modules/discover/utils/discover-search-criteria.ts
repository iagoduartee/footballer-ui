import type {
  DiscoverPlayersParams,
  DiscoverTab,
} from "@/modules/discover/types/discover.types";

/**
 * When true, backend accepts `GET /search?q=` without player filters (browse mode).
 * Discover fires `GET /search?q=` on initial load and when q is cleared.
 */
export const DISCOVER_ALLOWS_EMPTY_Q_BROWSE = true;

/** Player filters recognized by the API (sort alone does not count). */
export function hasDiscoverPlayerFilters(params: DiscoverPlayersParams): boolean {
  if (params.position && params.position.length > 0) return true;
  if (params.minRating != null) return true;
  if (params.minGoals != null) return true;
  if (params.minAssists != null) return true;
  if (params.maxAge != null) return true;
  if (params.city?.trim()) return true;
  if (params.state) return true;
  if (params.isAvailableForOffers === true) return true;
  if (params.onlyWithAchievements === true) return true;
  return false;
}

/** Non-empty q or at least one player filter — mirrors backend validation when browse is off. */
export function hasDiscoverPlayerSearchCriteria(params: DiscoverPlayersParams): boolean {
  const q = params.q?.trim() ?? "";
  if (q.length > 0) return true;
  return hasDiscoverPlayerFilters(params);
}

export function canFetchDiscoverPlayers(params: DiscoverPlayersParams): boolean {
  if (canBrowseWithEmptyQuery(params)) {
    return true;
  }
  return hasDiscoverPlayerSearchCriteria(params);
}

function hasNonPlayerSearchQuery(params: DiscoverPlayersParams): boolean {
  return (params.q?.trim() ?? "").length > 0;
}

function canBrowseWithEmptyQuery(params: DiscoverPlayersParams): boolean {
  return (
    DISCOVER_ALLOWS_EMPTY_Q_BROWSE &&
    params.q !== undefined &&
    params.q.trim().length === 0 &&
    !hasDiscoverPlayerFilters(params)
  );
}

export function canFetchDiscoverSearch(
  params: DiscoverPlayersParams,
  tab: DiscoverTab,
): boolean {
  if (tab === "players") {
    return canFetchDiscoverPlayers(params);
  }
  if (canBrowseWithEmptyQuery(params)) {
    return true;
  }
  return hasNonPlayerSearchQuery(params);
}

export function isDiscoverIdleState(
  params: DiscoverPlayersParams,
  tab: DiscoverTab,
): boolean {
  return !canFetchDiscoverSearch(params, tab);
}

/** Sends player-specific filters only when browsing the players tab. */
export function buildDiscoverApiParams(
  params: DiscoverPlayersParams,
  tab: DiscoverTab,
): DiscoverPlayersParams {
  const q = params.q?.trim() ?? "";

  if (tab !== "players") {
    return { q };
  }

  return params;
}
