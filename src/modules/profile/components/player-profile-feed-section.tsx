import { Loader2, Newspaper } from "lucide-react";
import { useMemo } from "react";
import { FeedHubCard } from "@/modules/feed/components/feed-hub-card";
import { usePlayerFeedInfiniteQuery } from "@/modules/profile/queries/usePlayerFeedInfiniteQuery";
import { Button } from "@/shared/components/ui/button";

type PlayerProfileFeedSectionProps = {
  readonly playerId: string;
  readonly enabled?: boolean;
};

export function PlayerProfileFeedSection({
  playerId,
  enabled = true,
}: PlayerProfileFeedSectionProps) {
  const feedQuery = usePlayerFeedInfiniteQuery({ playerId, enabled });
  const items = useMemo(
    () => feedQuery.data?.pages.flatMap((page) => page.items) ?? [],
    [feedQuery.data],
  );

  if (feedQuery.isLoading) {
    return (
      <div className="flex items-center justify-center rounded-2xl border border-dashed border-border bg-card/40 p-10">
        <Loader2 className="h-5 w-5 animate-spin text-primary" aria-hidden />
      </div>
    );
  }

  if (feedQuery.isError) {
    return (
      <div className="rounded-2xl border border-destructive/30 bg-destructive/5 p-6 text-center">
        <p className="text-sm text-destructive">Não foi possível carregar a atividade.</p>
        <Button
          onClick={() => {
            void feedQuery.refetch();
          }}
          size="sm"
          variant="outline"
          className="mt-3"
        >
          Tentar novamente
        </Button>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-border bg-card/40 p-8 text-center">
        <Newspaper className="mx-auto h-8 w-8 text-muted-foreground/60" aria-hidden />
        <p className="mt-3 text-sm font-medium">Nenhuma atividade recente</p>
        <p className="mt-1 text-xs text-muted-foreground">
          MVPs, conquistas e prêmios de campeonato aparecerão aqui.
        </p>
      </div>
    );
  }

  return (
    <div>
      <ul className="space-y-2">
        {items.map((item) => (
          <li key={item.id}>
            <FeedHubCard item={item} />
          </li>
        ))}
      </ul>
      {feedQuery.hasNextPage ? (
        <div className="mt-4 flex justify-center">
          <Button
            type="button"
            onClick={() => {
              void feedQuery.fetchNextPage();
            }}
            disabled={feedQuery.isFetchingNextPage}
            size="sm"
            variant="outline"
            className="rounded-full"
          >
            {feedQuery.isFetchingNextPage ? (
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
    </div>
  );
}
