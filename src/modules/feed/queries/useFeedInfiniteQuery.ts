import { useInfiniteQuery } from "@tanstack/react-query";
import { feedKeys } from "@/modules/feed/queries/feed.keys";
import { fetchFeedPage } from "@/modules/feed/services/feed.service";
import { FEED_PAGE_SIZE, type FeedListCategory } from "@/modules/feed/types/feed.types";

export function useFeedInfiniteQuery(category: FeedListCategory) {
  return useInfiniteQuery({
    queryKey: feedKeys.list(FEED_PAGE_SIZE, category),
    queryFn: ({ pageParam, signal }) =>
      fetchFeedPage(
        {
          limit: FEED_PAGE_SIZE,
          cursor: pageParam,
          category,
        },
        signal,
      ),
    initialPageParam: undefined as string | undefined,
    getNextPageParam: (lastPage) => lastPage.nextCursor ?? undefined,
    staleTime: 30_000,
  });
}
