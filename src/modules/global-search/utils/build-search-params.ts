import type { GlobalSearchParamsApi } from "@/modules/global-search/types/global-search.api.types";

/**
 * Builds query string for GET /search.
 * Discover always includes `q` (may be empty for browse — backend contract in docs/discover-search-api-contract.md).
 * Position: repeated keys (`position=FIXO&position=PIVO`). Backend also accepts
 * single value or CSV; we do not use `position[]`.
 */
export function buildGlobalSearchParams(params: GlobalSearchParamsApi): URLSearchParams {
  const searchParams = new URLSearchParams();

  if (params.q !== undefined) {
    searchParams.append("q", params.q.trim());
  }

  if (params.position && params.position.length > 0) {
    for (const position of params.position) {
      searchParams.append("position", position);
    }
  }

  if (params.minRating != null) searchParams.append("minRating", String(params.minRating));
  if (params.minGoals != null) searchParams.append("minGoals", String(params.minGoals));
  if (params.minAssists != null) searchParams.append("minAssists", String(params.minAssists));
  if (params.maxAge != null) searchParams.append("maxAge", String(params.maxAge));

  const city = params.city?.trim();
  if (city) searchParams.append("city", city);

  if (params.state) searchParams.append("state", params.state);

  if (params.isAvailableForOffers === true) {
    searchParams.append("isAvailableForOffers", "true");
  }

  if (params.onlyWithAchievements === true) {
    searchParams.append("onlyWithAchievements", "true");
  }

  if (params.sort) searchParams.append("sort", params.sort);

  return searchParams;
}

export function stableSearchParamsKey(params: GlobalSearchParamsApi): string {
  return buildGlobalSearchParams(params).toString();
}

export function hasActiveSearchParams(params: GlobalSearchParamsApi): boolean {
  const q = params.q?.trim();
  if (q && q.length > 0) return true;
  if (params.position && params.position.length > 0) return true;
  if (params.minRating != null) return true;
  if (params.minGoals != null) return true;
  if (params.minAssists != null) return true;
  if (params.maxAge != null) return true;
  if (params.city?.trim()) return true;
  if (params.state) return true;
  if (params.isAvailableForOffers === true) return true;
  if (params.onlyWithAchievements === true) return true;
  if (params.sort) return true;
  return false;
}
