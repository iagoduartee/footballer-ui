import { useQuery } from "@tanstack/react-query";
import { postMatchKeys } from "@/modules/post-match/queries/post-match.keys";
import { fetchPendingPostMatchExperience } from "@/modules/post-match/services/post-match.service";

export function usePostMatchPendingQuery(enabled: boolean) {
  return useQuery({
    queryKey: postMatchKeys.pending(),
    queryFn: ({ signal }) => fetchPendingPostMatchExperience(signal),
    enabled,
    staleTime: 0,
    retry: false,
  });
}
