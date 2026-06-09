import { FeedPageContextPanel } from "@/modules/feed/components/feed-page-context-panel";
import { FeedPageFilterPills } from "@/modules/feed/components/feed-page-filter-pills";
import { FeedPageHeader } from "@/modules/feed/components/feed-page-header";
import { FeedPageTimeline } from "@/modules/feed/components/feed-page-timeline";
import { useFeedPage } from "@/modules/feed/hooks/use-feed-page";

export function FeedPage() {
  const {
    category,
    setCategory,
    items,
    isInitialLoading,
    isFetchingNextPage,
    hasNextPage,
    isError,
    errorMessage,
    onLoadMore,
    onRetry,
  } = useFeedPage();

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-6 md:py-10">
      <FeedPageHeader />
      <FeedPageFilterPills activeCategory={category} onCategoryChange={setCategory} />

      <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
        <FeedPageTimeline
          items={items}
          isInitialLoading={isInitialLoading}
          isFetchingNextPage={isFetchingNextPage}
          hasNextPage={hasNextPage}
          isError={isError}
          errorMessage={errorMessage}
          onLoadMore={onLoadMore}
          onRetry={onRetry}
        />
        <FeedPageContextPanel />
      </div>
    </div>
  );
}
