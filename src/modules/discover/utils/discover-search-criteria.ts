import type { DiscoverPlayersParams } from "@/modules/discover/types/discover.types";

/**
 * When true, backend accepts `GET /search?q=` without player filters (browse mode).
 * Set to true after backend deploy; while false, Discover shows idle state on initial load.
 */
export const DISCOVER_ALLOWS_EMPTY_Q_BROWSE = false;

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
  if (
    DISCOVER_ALLOWS_EMPTY_Q_BROWSE &&
    params.q !== undefined &&
    params.q.trim().length === 0 &&
    !hasDiscoverPlayerFilters(params)
  ) {
    return true;
  }
  return hasDiscoverPlayerSearchCriteria(params);
}

export function isDiscoverIdleState(params: DiscoverPlayersParams): boolean {
  return !canFetchDiscoverPlayers(params);
}
