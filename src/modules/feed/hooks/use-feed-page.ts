import { useCallback, useMemo, useState } from "react";
import { useFeedInfiniteQuery } from "@/modules/feed/queries/useFeedInfiniteQuery";
import type { FeedListCategory } from "@/modules/feed/types/feed.types";
import { isCuratedFeedItem } from "@/modules/feed/utils/is-curated-feed-item";

export function useFeedPage() {
  const [category, setCategory] = useState<FeedListCategory>("ALL");
  const {
    data,
    isLoading,
    isFetchingNextPage,
    hasNextPage,
    fetchNextPage,
    isError,
    error,
    refetch,
  } = useFeedInfiniteQuery(category);

  const items = useMemo(
    () =>
      (data?.pages.flatMap((page) => page.items) ?? []).filter(isCuratedFeedItem),
    [data],
  );

  const isInitialLoading = isLoading && items.length === 0;
  const errorMessage =
    error instanceof Error
      ? error.message
      : isError
        ? "Não foi possível carregar o feed."
        : null;

  const handleLoadMore = useCallback(() => {
    if (hasNextPage && !isFetchingNextPage) {
      void fetchNextPage();
    }
  }, [fetchNextPage, hasNextPage, isFetchingNextPage]);

  const handleRetry = useCallback(() => {
    void refetch();
  }, [refetch]);

  return {
    category,
    setCategory,
    items,
    isInitialLoading,
    isFetchingNextPage,
    hasNextPage: hasNextPage ?? false,
    isError,
    errorMessage,
    onLoadMore: handleLoadMore,
    onRetry: handleRetry,
  };
}
