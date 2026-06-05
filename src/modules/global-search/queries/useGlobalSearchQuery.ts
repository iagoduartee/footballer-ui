import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { globalSearchKeys } from "@/modules/global-search/queries/global-search.keys";
import { searchGlobal } from "@/modules/global-search/services/global-search.service";

export function useGlobalSearchQuery(query: string) {
  const normalizedQuery = query.trim();

  return useQuery({
    queryKey: globalSearchKeys.search(normalizedQuery),
    queryFn: ({ signal }) => searchGlobal(normalizedQuery, signal),
    enabled: normalizedQuery.length > 0,
    staleTime: 30_000,
    placeholderData: keepPreviousData,
  });
}
