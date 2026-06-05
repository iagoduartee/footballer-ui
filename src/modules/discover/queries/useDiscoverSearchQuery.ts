import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { discoverKeys } from "@/modules/discover/queries/discover.keys";
import { fetchDiscoverSearch } from "@/modules/discover/services/discover-search.service";
import type {
  DiscoverPlayersParams,
  DiscoverTab,
} from "@/modules/discover/types/discover.types";
import { DISCOVER_MAX_QUERY_LENGTH } from "@/modules/discover/types/discover.types";
import { canFetchDiscoverSearch } from "@/modules/discover/utils/discover-search-criteria";

function isQueryValid(params: DiscoverPlayersParams): boolean {
  const q = params.q?.trim() ?? "";
  if (q.length === 0) return true;
  return q.length <= DISCOVER_MAX_QUERY_LENGTH;
}

export function useDiscoverSearchQuery(params: DiscoverPlayersParams, tab: DiscoverTab) {
  return useQuery({
    queryKey: discoverKeys.search(tab, params),
    queryFn: ({ signal }) => fetchDiscoverSearch(params, tab, signal),
    enabled: isQueryValid(params) && canFetchDiscoverSearch(params, tab),
    staleTime: 30_000,
    placeholderData: keepPreviousData,
  });
}
