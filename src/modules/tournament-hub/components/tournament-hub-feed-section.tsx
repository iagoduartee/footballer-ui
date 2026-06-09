import { Loader2, Zap } from "lucide-react";
import { Button } from "@/shared/components/ui/button";
import { FeedHubCard } from "@/modules/feed/components/feed-hub-card";
import type { FeedItem } from "@/modules/feed/types/feed.types";
import { TournamentHubEmptyState } from "@/modules/tournament-hub/components/tournament-hub-empty-state";
import { TournamentHubSectionHeader } from "@/modules/tournament-hub/components/tournament-hub-section-header";

type TournamentHubFeedSectionProps = {
  readonly items: readonly FeedItem[];
  readonly isLoading: boolean;
  readonly isError: boolean;
  readonly hasMore: boolean;
  readonly isFetchingMore: boolean;
  readonly onRetry: () => void;
  readonly onLoadMore: () => void;
};

export function TournamentHubFeedSection({
  items,
  isLoading,
  isError,
  hasMore,
  isFetchingMore,
  onRetry,
  onLoadMore,
}: TournamentHubFeedSectionProps) {
  return (
    <section>
      <TournamentHubSectionHeader
        icon={Zap}
        title="Feed do torneio"
        subtitle="O que acabou de acontecer"
        badge={items.length > 0 ? String(items.length) : undefined}
      />
      {isLoading ? (
        <div className="flex items-center justify-center rounded-xl border border-dashed border-border bg-card/40 p-8">
          <Loader2 className="h-5 w-5 animate-spin text-primary" aria-hidden />
        </div>
      ) : isError ? (
        <div className="rounded-xl border border-destructive/30 bg-destructive/5 p-5 text-center">
          <p className="text-xs text-destructive">Não foi possível carregar o feed.</p>
          <Button onClick={onRetry} size="sm" variant="outline" className="mt-3">
            Tentar novamente
          </Button>
        </div>
      ) : items.length === 0 ? (
        <TournamentHubEmptyState text="Sem atividade ainda. Os destaques aparecerão aqui assim que as partidas começarem." />
      ) : (
        <>
          <ul className="space-y-2">
            {items.map((item) => (
              <li key={item.id}>
                <FeedHubCard item={item} />
              </li>
            ))}
          </ul>
          {hasMore ? (
            <div className="mt-3 flex justify-center">
              <Button
                onClick={onLoadMore}
                disabled={isFetchingMore}
                size="sm"
                variant="outline"
                className="rounded-full"
              >
                {isFetchingMore ? (
                  <>
                    <Loader2 className="mr-1 h-3.5 w-3.5 animate-spin" aria-hidden />
                    Carregando…
                  </>
                ) : (
                  "Carregar mais"
                )}
              </Button>
            </div>
          ) : null}
        </>
      )}
    </section>
  );
}
