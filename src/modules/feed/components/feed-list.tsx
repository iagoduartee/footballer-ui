import { useEffect, useRef } from "react";
import { Loader2 } from "lucide-react";
import { FeedCard } from "@/modules/feed/components/feed-card";
import { FeedEmptyState } from "@/modules/feed/components/feed-empty-state";
import type { FeedItem } from "@/modules/feed/types/feed.types";

type FeedListProps = {
  readonly items: readonly FeedItem[];
  readonly isInitialLoading: boolean;
  readonly isFetchingNextPage: boolean;
  readonly hasNextPage: boolean;
  readonly isError: boolean;
  readonly errorMessage: string | null;
  readonly onLoadMore: () => void;
  readonly onRetry: () => void;
};

export function FeedList({
  items,
  isInitialLoading,
  isFetchingNextPage,
  hasNextPage,
  isError,
  errorMessage,
  onLoadMore,
  onRetry,
}: FeedListProps) {
  const sentinelRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const node = sentinelRef.current;
    if (!node || !hasNextPage || isFetchingNextPage) {
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          onLoadMore();
        }
      },
      { rootMargin: "200px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [hasNextPage, isFetchingNextPage, onLoadMore]);

  if (isInitialLoading) {
    return <FeedEmptyState variant="loading" />;
  }

  if (isError && items.length === 0) {
    return <FeedEmptyState variant="error" message={errorMessage} onRetry={onRetry} />;
  }

  if (items.length === 0) {
    return <FeedEmptyState variant="empty" />;
  }

  return (
    <div className="space-y-4 lg:space-y-6">
      {items.map((item) => (
        <FeedCard key={item.id} item={item} />
      ))}
      <div ref={sentinelRef} className="h-1" aria-hidden />
      {isFetchingNextPage ? (
        <div className="flex justify-center py-4">
          <Loader2 className="h-5 w-5 animate-spin text-primary" aria-hidden />
        </div>
      ) : null}
    </div>
  );
}
