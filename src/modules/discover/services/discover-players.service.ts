import { httpClient } from "@/core/api/httpClient";
import { mapDiscoverPlayersFromSearchResponse } from "@/modules/discover/services/discover-player.mappers";
import type {
  DiscoverPlayersParams,
  DiscoverPlayersResult,
} from "@/modules/discover/types/discover.types";
import { buildDiscoverSearchParams } from "@/modules/discover/utils/serialize-discover-params";
import type { GlobalSearchResponseApi } from "@/modules/global-search/types/global-search.api.types";

/**
 * Discover listing via GET /search.
 * Always sends `q` (empty string on initial load with zero filters).
 * Backend must accept `GET /search?q=` as default player browse — see docs/discover-search-api-contract.md.
 */
export async function fetchDiscoverPlayers(
  params: DiscoverPlayersParams,
  signal?: AbortSignal,
): Promise<DiscoverPlayersResult> {
  const response = await httpClient.get<GlobalSearchResponseApi>("/search", {
    params: buildDiscoverSearchParams(params),
    signal,
  });
  return mapDiscoverPlayersFromSearchResponse(response.data);
}
