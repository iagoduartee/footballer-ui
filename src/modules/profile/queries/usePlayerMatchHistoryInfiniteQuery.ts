import { useInfiniteQuery } from "@tanstack/react-query";
import { profileKeys } from "@/modules/profile/queries/profile.keys";
import {
  getMyPlayerMatchHistory,
  getPublicPlayerMatchHistory,
  PLAYER_MATCH_HISTORY_PAGE_SIZE,
} from "@/modules/profile/services/player-match-history.service";

type UsePlayerMatchHistoryInfiniteQueryOptions = {
  readonly playerId?: string;
};

export function usePlayerMatchHistoryInfiniteQuery({
  playerId,
}: UsePlayerMatchHistoryInfiniteQueryOptions = {}) {
  const isPublic = playerId != null && playerId.trim().length > 0;

  return useInfiniteQuery({
    queryKey: isPublic
      ? profileKeys.matchHistoryPublic(playerId, PLAYER_MATCH_HISTORY_PAGE_SIZE)
      : profileKeys.matchHistoryMe(PLAYER_MATCH_HISTORY_PAGE_SIZE),
    queryFn: ({ pageParam, signal }) =>
      isPublic
        ? getPublicPlayerMatchHistory(
            playerId,
            { limit: PLAYER_MATCH_HISTORY_PAGE_SIZE, cursor: pageParam },
            signal,
          )
        : getMyPlayerMatchHistory(
            { limit: PLAYER_MATCH_HISTORY_PAGE_SIZE, cursor: pageParam },
            signal,
          ),
    initialPageParam: undefined as string | undefined,
    getNextPageParam: (lastPage) => lastPage.nextCursor ?? undefined,
    staleTime: 30_000,
  });
}
