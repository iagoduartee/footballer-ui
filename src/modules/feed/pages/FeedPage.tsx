import { FeedContextPanel } from "@/modules/feed/components/feed-context-panel";
import { FeedFilterTabs } from "@/modules/feed/components/feed-filter-tabs";
import { FeedList } from "@/modules/feed/components/feed-list";
import { FeedPageHeader } from "@/modules/feed/components/feed-page-header";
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
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
      <FeedPageHeader />
      <FeedFilterTabs activeCategory={category} onCategoryChange={setCategory} />

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-[280px_1fr]">
        <div className="hidden lg:block">
          <FeedContextPanel />
        </div>

        <section>
          <FeedList
            items={items}
            isInitialLoading={isInitialLoading}
            isFetchingNextPage={isFetchingNextPage}
            hasNextPage={hasNextPage}
            isError={isError}
            errorMessage={errorMessage}
            onLoadMore={onLoadMore}
            onRetry={onRetry}
          />
        </section>
      </div>
    </div>
  );
}
