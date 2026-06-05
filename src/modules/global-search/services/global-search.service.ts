import { httpClient } from "@/core/api/httpClient";
import { mapGlobalSearchResponse } from "@/modules/global-search/services/global-search.mappers";
import type {
  GlobalSearchParamsApi,
  GlobalSearchResponseApi,
} from "@/modules/global-search/types/global-search.api.types";
import type { GlobalSearchResults } from "@/modules/global-search/types/global-search.types";
import {
  buildGlobalSearchParams,
  hasActiveSearchParams,
} from "@/modules/global-search/utils/build-search-params";

const EMPTY_RESULTS: GlobalSearchResults = {
  players: [],
  teams: [],
  coaches: [],
  tournaments: [],
};

function normalizeSearchParams(paramsOrQuery: GlobalSearchParamsApi | string): GlobalSearchParamsApi {
  if (typeof paramsOrQuery === "string") {
    return { q: paramsOrQuery.trim() };
  }
  return paramsOrQuery;
}

export async function searchGlobal(
  paramsOrQuery: GlobalSearchParamsApi | string,
  signal?: AbortSignal,
): Promise<GlobalSearchResults> {
  const params = normalizeSearchParams(paramsOrQuery);

  if (!hasActiveSearchParams(params)) {
    return EMPTY_RESULTS;
  }

  const response = await httpClient.get<GlobalSearchResponseApi>("/search", {
    params: buildGlobalSearchParams(params),
    signal,
  });

  return mapGlobalSearchResponse(response.data);
}

export function hasGlobalSearchResults(results: GlobalSearchResults): boolean {
  return countGlobalSearchResults(results) > 0;
}

export function countGlobalSearchResults(results: GlobalSearchResults): number {
  return (
    results.players.length +
    results.teams.length +
    results.coaches.length +
    results.tournaments.length
  );
}
