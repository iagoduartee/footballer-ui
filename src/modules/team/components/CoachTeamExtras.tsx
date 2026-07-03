import { useEffect, useMemo, useState } from "react";
import { Search, Send, Star, History, UserPlus, ClipboardCheck } from "lucide-react";
import { Button } from "@/shared/components/ui/button";
import { RatingBadge, ResultPill } from "@/components/RatingBadge";
import { PositionBadge } from "@/components/PositionBadge";
import { PlayerSearchResults } from "@/components/PlayerSearchResults";
import { formatMatchDate } from "@/shared/utils";
import type { Match } from "@/shared/types";
import type { TeamPageRosterPlayer } from "@/modules/team/types/team-page.types";
import {
  searchPlayerProfiles,
  type PlayerProfileSearchApiItem,
} from "@/modules/discover/services/discover-player-search.service";

function mockCoachAvgFor(player: TeamPageRosterPlayer, index: number): number {
  const seed = player.id.split("").reduce((acc, char) => acc + char.charCodeAt(0), 0);
  const base = 6.5 + (seed % 25) / 10;
  const wobble = ((index % 7) - 3) / 10;
  return Math.max(5.5, Math.min(9.0, +(base + wobble).toFixed(1)));
}

type CoachPlayerEvaluationsProps = {
  readonly members: readonly TeamPageRosterPlayer[];
};

export function CoachPlayerEvaluations({ members }: CoachPlayerEvaluationsProps) {
  const rows = useMemo(
    () =>
      members
        .map((member, index) => ({
          member,
          avg: mockCoachAvgFor(member, index),
          sessions: 3 + (index % 6),
        }))
        .sort((a, b) => b.avg - a.avg),
    [members],
  );

  const overall = rows.length
    ? +(rows.reduce((acc, row) => acc + row.avg, 0) / rows.length).toFixed(2)
    : 0;

  return (
    <section className="overflow-hidden rounded-xl border border-border bg-card">
      <header className="flex items-center justify-between gap-3 border-b border-border bg-muted/30 px-4 py-2.5">
        <div className="flex items-center gap-2">
          <ClipboardCheck className="h-4 w-4 text-primary" aria-hidden />
          <h3 className="font-display text-sm font-semibold uppercase tracking-wider">
            Avaliações do elenco
          </h3>
        </div>
        <div className="flex items-center gap-2 text-[11px] text-muted-foreground">
          Média
          <span className="font-mono text-sm font-bold text-foreground tabular-nums">
            {overall.toFixed(2)}
          </span>
        </div>
      </header>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="text-[10px] uppercase tracking-widest text-muted-foreground">
            <tr>
              <th className="px-3 py-2 text-left font-medium">Jogador</th>
              <th className="px-3 py-2 text-left font-medium">Pos</th>
              <th className="hidden px-3 py-2 text-right font-medium sm:table-cell">Sessões</th>
              <th className="px-3 py-2 text-right font-medium">Média</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {rows.map(({ member, avg, sessions }, index) => (
              <tr key={member.id} className="transition-colors hover:bg-accent/40">
                <td className="px-3 py-2.5">
                  <div className="flex items-center gap-2.5">
                    <span className="font-mono text-[10px] text-muted-foreground">
                      #{(index + 1).toString().padStart(2, "0")}
                    </span>
                    <span className="truncate font-medium">{member.user.name}</span>
                  </div>
                </td>
                <td className="px-3 py-2.5">
                  <PositionBadge position={member.position} size="compact" />
                </td>
                <td className="hidden px-3 py-2.5 text-right font-mono text-xs text-muted-foreground tabular-nums sm:table-cell">
                  {sessions}
                </td>
                <td className="px-3 py-2.5 text-right">
                  <RatingBadge rating={avg} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

type TeamRecentMatchesProps = {
  readonly matches: readonly Match[];
};

export function TeamRecentMatches({ matches }: TeamRecentMatchesProps) {
  return (
    <section className="overflow-hidden rounded-xl border border-border bg-card">
      <header className="flex items-center justify-between gap-3 border-b border-border bg-muted/30 px-4 py-2.5">
        <div className="flex items-center gap-2">
          <History className="h-4 w-4 text-primary" aria-hidden />
          <h3 className="font-display text-sm font-semibold uppercase tracking-wider">
            Partidas recentes
          </h3>
        </div>
        <span className="text-[11px] text-muted-foreground">{matches.length} jogos</span>
      </header>
      <ul className="divide-y divide-border">
        {matches.slice(0, 6).map((match) => (
          <li
            key={match.id}
            className="flex items-center gap-3 px-4 py-2.5 text-sm transition-colors hover:bg-accent/40"
          >
            <ResultPill result={match.result} />
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <span className="truncate font-medium">
                  {match.homeAway === "H" ? "vs" : "@"} {match.opponent}
                </span>
                <span className="font-mono text-xs text-muted-foreground">
                  {match.scoreFor}–{match.scoreAgainst}
                </span>
              </div>
              <div className="mt-0.5 text-[11px] text-muted-foreground">
                {match.competition} · {formatMatchDate(match.date)}
              </div>
            </div>
            <div className="flex items-center gap-1 text-[11px] text-muted-foreground">
              <Star className="h-3 w-3 text-amber-400" aria-hidden />
              <span className="font-mono tabular-nums text-foreground">{match.rating.toFixed(1)}</span>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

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
