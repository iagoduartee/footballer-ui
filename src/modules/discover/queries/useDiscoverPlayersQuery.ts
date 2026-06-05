import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { fetchDiscoverPlayers } from "@/modules/discover/services/discover-players.service";
import { discoverKeys } from "@/modules/discover/queries/discover.keys";
import type { DiscoverPlayersParams } from "@/modules/discover/types/discover.types";
import { DISCOVER_MAX_QUERY_LENGTH } from "@/modules/discover/types/discover.types";
import { canFetchDiscoverPlayers } from "@/modules/discover/utils/discover-search-criteria";

function isQueryValid(params: DiscoverPlayersParams): boolean {
  const q = params.q?.trim() ?? "";
  if (q.length === 0) return true;
  return q.length <= DISCOVER_MAX_QUERY_LENGTH;
}

export function useDiscoverPlayersQuery(params: DiscoverPlayersParams) {
  return useQuery({
    queryKey: discoverKeys.players(params),
    queryFn: ({ signal }) => fetchDiscoverPlayers(params, signal),
    enabled: isQueryValid(params) && canFetchDiscoverPlayers(params),
    staleTime: 30_000,
    placeholderData: keepPreviousData,
  });
}
