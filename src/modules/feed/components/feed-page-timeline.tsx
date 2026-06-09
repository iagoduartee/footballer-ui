import { Loader2 } from "lucide-react";
import { FeedPageCard } from "@/modules/feed/components/feed-page-card";
import { FeedPageEmptyState } from "@/modules/feed/components/feed-page-empty-state";
import type { FeedItem } from "@/modules/feed/types/feed.types";
import { Button } from "@/shared/components/ui/button";
import { Card } from "@/shared/components/ui/card";

type FeedPageTimelineProps = {
  readonly items: readonly FeedItem[];
  readonly isInitialLoading: boolean;
  readonly isFetchingNextPage: boolean;
  readonly hasNextPage: boolean;
  readonly isError: boolean;
  readonly errorMessage: string | null;
  readonly onLoadMore: () => void;
  readonly onRetry: () => void;
};

export function FeedPageTimeline({
  items,
  isInitialLoading,
  isFetchingNextPage,
  hasNextPage,
  isError,
  errorMessage,
  onLoadMore,
  onRetry,
}: FeedPageTimelineProps) {
  if (isInitialLoading) {
    return (
      <Card className="flex items-center justify-center rounded-2xl border-dashed border-border/60 bg-card/40 p-10">
        <Loader2 className="h-5 w-5 animate-spin text-primary" aria-hidden />
        <span className="sr-only">Carregando atividade…</span>
      </Card>
    );
  }

  if (isError && items.length === 0) {
    return (
      <Card className="flex flex-col items-center gap-3 rounded-2xl border-destructive/30 bg-destructive/5 p-10 text-center">
        <p className="text-sm text-destructive">
          {errorMessage ?? "Não foi possível carregar o feed. Tente novamente."}
        </p>
        <Button onClick={onRetry} size="sm" variant="outline">
          Tentar novamente
        </Button>
      </Card>
    );
  }

  if (items.length === 0) {
    return <FeedPageEmptyState />;
  }

  return (
    <div className="space-y-3">
      {items.map((item) => (
        <FeedPageCard key={item.id} item={item} />
      ))}
      {hasNextPage ? (
        <div className="pt-2 text-center">
          <Button
            variant="outline"
            size="sm"
            onClick={onLoadMore}
            disabled={isFetchingNextPage}
          >
            {isFetchingNextPage ? (
              <>
                <Loader2 className="mr-1.5 h-3.5 w-3.5 animate-spin" aria-hidden />
                Carregando…
              </>
            ) : (
              "Carregar mais"
            )}
          </Button>
        </div>
      ) : null}
    </div>
  );
}
