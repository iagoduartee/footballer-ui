import { useInfiniteQuery } from "@tanstack/react-query";
import { profileKeys } from "@/modules/profile/queries/profile.keys";
import {
  fetchPlayerProfileFeedPage,
  PLAYER_PROFILE_FEED_PAGE_SIZE,
} from "@/modules/profile/services/player-profile-feed.service";

type UsePlayerFeedInfiniteQueryInput = {
  readonly playerId: string;
  readonly enabled?: boolean;
};

export function usePlayerFeedInfiniteQuery({
  playerId,
  enabled = true,
}: UsePlayerFeedInfiniteQueryInput) {
  return useInfiniteQuery({
    queryKey: profileKeys.feed(playerId, PLAYER_PROFILE_FEED_PAGE_SIZE),
    queryFn: ({ pageParam, signal }) =>
      fetchPlayerProfileFeedPage(
        {
          playerId,
          limit: PLAYER_PROFILE_FEED_PAGE_SIZE,
          cursor: pageParam,
        },
        signal,
      ),
    initialPageParam: undefined as string | undefined,
    getNextPageParam: (lastPage) => lastPage.nextCursor ?? undefined,
    enabled: enabled && Boolean(playerId),
    staleTime: 30_000,
  });
}
