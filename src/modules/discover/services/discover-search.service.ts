import { httpClient } from "@/core/api/httpClient";
import { mapDiscoverSearchFromSearchResponse } from "@/modules/discover/services/discover-player.mappers";
import type {
  DiscoverPlayersParams,
  DiscoverSearchResult,
  DiscoverTab,
} from "@/modules/discover/types/discover.types";
import { buildDiscoverApiParams } from "@/modules/discover/utils/discover-search-criteria";
import { buildDiscoverSearchParams } from "@/modules/discover/utils/serialize-discover-params";
import type { GlobalSearchResponseApi } from "@/modules/global-search/types/global-search.api.types";

/**
 * Discover listing via GET /search.
 * Player filters are sent only when tab is "players".
 */
export async function fetchDiscoverSearch(
  params: DiscoverPlayersParams,
  tab: DiscoverTab,
  signal?: AbortSignal,
): Promise<DiscoverSearchResult> {
  const apiParams = buildDiscoverApiParams(params, tab);
  const response = await httpClient.get<GlobalSearchResponseApi>("/search", {
    params: buildDiscoverSearchParams(apiParams),
    signal,
  });
  return mapDiscoverSearchFromSearchResponse(response.data);
}
