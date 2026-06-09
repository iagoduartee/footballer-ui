import { useMemo } from "react";
import { MatchHistoryTable } from "@/components/MatchHistoryTable";
import { Button } from "@/shared/components/ui/button";
import { usePlayerMatchHistoryInfiniteQuery } from "@/modules/profile/queries/usePlayerMatchHistoryInfiniteQuery";
import { entityPaths } from "@/shared/navigation/entity-paths";

type PlayerProfileMatchHistorySectionProps = {
  readonly playerId?: string;
  readonly totalMatches: number;
};

export function PlayerProfileMatchHistorySection({
  playerId,
  totalMatches,
}: PlayerProfileMatchHistorySectionProps) {
  const historyQuery = usePlayerMatchHistoryInfiniteQuery({ playerId });
  const matches = useMemo(
    () => historyQuery.data?.pages.flatMap((page) => page.items) ?? [],
    [historyQuery.data?.pages],
  );

  if (historyQuery.isLoading) {
    return (
      <div className="rounded-xl border border-border bg-card p-6 text-sm text-muted-foreground">
        Carregando historico de partidas...
      </div>
    );
  }

  if (historyQuery.error) {
    return (
      <div className="rounded-xl border border-destructive/30 bg-destructive/5 p-6 text-sm text-destructive">
        Nao foi possivel carregar o historico de partidas.
      </div>
    );
  }

  return (
    <div>
      <div className="mb-2 flex items-center justify-between">
        <h2 className="font-display text-sm font-semibold uppercase tracking-wider text-muted-foreground">
          Historico de Partidas
        </h2>
        <span className="text-xs text-muted-foreground">{totalMatches} partidas</span>
      </div>
      {matches.length > 0 ? (
        <>
          <MatchHistoryTable
            matches={matches}
            showCompetition
            getMatchHref={(match) => entityPaths.match(match.id)}
          />
          {historyQuery.hasNextPage ? (
            <div className="mt-4 flex justify-center">
              <Button
                type="button"
                variant="outline"
                size="sm"
                disabled={historyQuery.isFetchingNextPage}
                onClick={() => {
                  void historyQuery.fetchNextPage();
                }}
              >
                {historyQuery.isFetchingNextPage ? "Carregando..." : "Carregar mais"}
              </Button>
            </div>
          ) : null}
        </>
      ) : (
        <p className="rounded-xl border border-border bg-card p-6 text-sm text-muted-foreground">
          Nenhuma partida registrada no historico.
        </p>
      )}
    </div>
  );
}
