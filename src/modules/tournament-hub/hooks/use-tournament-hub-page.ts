import { useMemo } from "react";
import { useInfiniteQuery, useQuery } from "@tanstack/react-query";
import { tournamentHubKeys } from "@/modules/tournament-hub/queries/tournament-hub.keys";
import {
  fetchTournamentAwards,
  fetchTournamentHubDetail,
  fetchTournamentHubFeedPage,
  fetchTournamentHubHighlights,
  fetchTournamentHubRankings,
  fetchTournamentHubStandings,
} from "@/modules/tournament-hub/services/tournament-hub.service";
import type { TournamentAward } from "@/modules/tournament-hub/types/tournament-award.types";
import type { FeedItem } from "@/modules/feed/types/feed.types";
import {
  TOURNAMENT_HUB_FEED_PAGE_SIZE,
  type TournamentHubMatch,
} from "@/modules/tournament-hub/types/tournament-hub.types";

type UseTournamentHubPageResult = {
  readonly detailQuery: ReturnType<typeof useQuery<Awaited<ReturnType<typeof fetchTournamentHubDetail>>>>;
  readonly rankingsQuery: ReturnType<typeof useQuery<Awaited<ReturnType<typeof fetchTournamentHubRankings>>>>;
  readonly standingsQuery: ReturnType<typeof useQuery<Awaited<ReturnType<typeof fetchTournamentHubStandings>>>>;
  readonly highlightsQuery: ReturnType<
    typeof useQuery<Awaited<ReturnType<typeof fetchTournamentHubHighlights>>>
  >;
  readonly feedQuery: ReturnType<typeof useInfiniteQuery<Awaited<ReturnType<typeof fetchTournamentHubFeedPage>>>>;
  readonly finishedMatches: readonly TournamentHubMatch[];
  readonly upcomingMatches: readonly TournamentHubMatch[];
  readonly feedItems: readonly FeedItem[];
  readonly awardsQuery: ReturnType<typeof useQuery<readonly TournamentAward[]>>;
};

export function useTournamentHubPage(tournamentId: string): UseTournamentHubPageResult {
  const enabled = Boolean(tournamentId);
  const detailQuery = useQuery({
    queryKey: tournamentHubKeys.detail(tournamentId),
    queryFn: ({ signal }) => fetchTournamentHubDetail(tournamentId, signal),
    enabled,
    staleTime: 30_000,
  });
  const rankingsQuery = useQuery({
    queryKey: tournamentHubKeys.rankings(tournamentId),
    queryFn: ({ signal }) => fetchTournamentHubRankings(tournamentId, signal),
    enabled,
    staleTime: 30_000,
  });
  const standingsQuery = useQuery({
    queryKey: tournamentHubKeys.standings(tournamentId),
    queryFn: ({ signal }) => fetchTournamentHubStandings(tournamentId, signal),
    enabled,
    staleTime: 30_000,
  });
  const highlightsQuery = useQuery({
    queryKey: tournamentHubKeys.highlights(tournamentId),
    queryFn: ({ signal }) => fetchTournamentHubHighlights(tournamentId, signal),
    enabled,
    staleTime: 30_000,
  });
  const awardsQuery = useQuery({
    queryKey: tournamentHubKeys.awards(tournamentId),
    queryFn: ({ signal }) => fetchTournamentAwards(tournamentId, signal),
    enabled,
    staleTime: 30_000,
  });
  const feedQuery = useInfiniteQuery({
    queryKey: tournamentHubKeys.feed(tournamentId),
    queryFn: ({ pageParam, signal }) =>
      fetchTournamentHubFeedPage(
        {
          tournamentId,
          limit: TOURNAMENT_HUB_FEED_PAGE_SIZE,
          cursor: pageParam,
        },
        signal,
      ),
    initialPageParam: undefined as string | undefined,
    getNextPageParam: (lastPage) => lastPage.nextCursor ?? undefined,
    enabled,
    staleTime: 30_000,
  });
  const matches = detailQuery.data?.matches ?? [];
  const finishedMatches = useMemo(
    () =>
      matches
        .filter((match) => match.status === "Finished")
        .slice()
        .sort((a, b) => b.date.localeCompare(a.date))
        .slice(0, 6),
    [matches],
  );
  const upcomingMatches = useMemo(
    () =>
      matches
        .filter((match) => match.status !== "Finished")
        .slice()
        .sort((a, b) => a.date.localeCompare(b.date))
        .slice(0, 6),
    [matches],
  );
  const feedItems = useMemo(
    () => feedQuery.data?.pages.flatMap((page) => page.items) ?? [],
    [feedQuery.data],
  );
  return {
    detailQuery,
    rankingsQuery,
    standingsQuery,
    highlightsQuery,
    feedQuery,
    finishedMatches,
    upcomingMatches,
    feedItems,
    awardsQuery,
  };
}
