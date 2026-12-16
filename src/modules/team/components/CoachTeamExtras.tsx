import { useEffect, useMemo, useState } from "react";
import { Search, Send, UserPlus } from "lucide-react";
import { Button } from "@/shared/components/ui/button";
import { PlayerSearchResults } from "@/components/PlayerSearchResults";
import {
  searchPlayerProfiles,
  type PlayerProfileSearchApiItem,
} from "@/modules/discover/services/discover-player-search.service";

type RecruitPlayersProps = {
  readonly excludePlayerIds: readonly string[];
  readonly onInvite: (player: PlayerProfileSearchApiItem) => void;
};

export function RecruitPlayers({ excludePlayerIds, onInvite }: RecruitPlayersProps) {
  const [query, setQuery] = useState("");
  const [focused, setFocused] = useState(false);
  const [results, setResults] = useState<PlayerProfileSearchApiItem[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [invited, setInvited] = useState<Set<string>>(new Set());

  const excluded = useMemo(() => new Set(excludePlayerIds), [excludePlayerIds]);

  useEffect(() => {
    const trimmed = query.trim();
    if (trimmed.length < 2) {
      setResults([]);
      setErrorMessage(null);
      return;
    }

    const controller = new AbortController();
    const timer = window.setTimeout(() => {
      setIsLoading(true);
      setErrorMessage(null);
      void searchPlayerProfiles(trimmed, controller.signal)
        .then((items) => {
          setResults(items.filter((item) => !excluded.has(item.player.id)));
        })
        .catch((error: unknown) => {
          if (controller.signal.aborted) return;
          setResults([]);
          setErrorMessage(
            error instanceof Error ? error.message : "Não foi possível buscar jogadores.",
          );
        })
        .finally(() => {
          if (!controller.signal.aborted) setIsLoading(false);
        });
    }, 300);

    return () => {
      controller.abort();
      window.clearTimeout(timer);
    };
  }, [query, excluded]);

  const handleInvite = (player: PlayerProfileSearchApiItem) => {
    setInvited((current) => new Set(current).add(player.player.id));
    onInvite(player);
  };

  const visibleResults = query.trim() ? results : [];

  return (
    <section className="overflow-hidden rounded-xl border border-border bg-card">
      <header className="flex items-center justify-between gap-3 border-b border-border bg-muted/30 px-4 py-2.5">
        <div className="flex items-center gap-2">
          <UserPlus className="h-4 w-4 text-primary" aria-hidden />
          <h3 className="font-display text-sm font-semibold uppercase tracking-wider">
            Recrutar jogadores
          </h3>
        </div>
      </header>

      <div className="space-y-3 p-4">
        <div className="relative min-w-[220px]">
          <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setFocused(true);
            }}
            onFocus={() => setFocused(true)}
            onBlur={() => window.setTimeout(() => setFocused(false), 150)}
            placeholder="Buscar atletas por nome..."
            autoComplete="off"
            className="h-9 w-full rounded-md border border-border bg-background pl-8 pr-3 text-sm placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
          />
          {focused ? (
            <PlayerSearchResults
              query={query}
              results={visibleResults}
              isLoading={isLoading}
              errorMessage={errorMessage}
              onSelect={(player) => {
                handleInvite(player);
                setQuery("");
                setFocused(false);
              }}
            />
          ) : null}
        </div>

        {!query.trim() ? (
          <p className="rounded-md border border-dashed border-border bg-background/40 p-4 text-center text-xs text-muted-foreground">
            Digite pelo menos 2 caracteres para buscar jogadores disponíveis.
          </p>
        ) : null}

        {query.trim().length >= 2 && !isLoading && visibleResults.length > 0 ? (
          <ul className="divide-y divide-border rounded-md border border-border">
            {visibleResults.slice(0, 5).map((player) => {
              const sent = invited.has(player.player.id);
              return (
                <li
                  key={player.player.id}
                  className="flex items-center gap-3 px-3 py-2.5 transition-colors hover:bg-accent/40"
                >
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent text-[11px] font-semibold">
                    {player.player.user.name
                      .split(" ")
                      .map((part) => part[0])
                      .slice(0, 2)
                      .join("")}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium">{player.player.user.name}</p>
                    <p className="mt-0.5 text-[11px] text-muted-foreground">
                      {player.team?.name ?? "Sem clube"}
                    </p>
                  </div>
                  <Button
                    size="sm"
                    variant={sent ? "outline" : "default"}
                    disabled={sent}
                    onClick={() => handleInvite(player)}
                    className="h-8 text-xs"
                  >
                    <Send className="mr-1 h-3 w-3" aria-hidden />
                    {sent ? "Convidado" : "Convidar"}
                  </Button>
                </li>
              );
            })}
          </ul>
        ) : null}
      </div>
    </section>
  );
}
