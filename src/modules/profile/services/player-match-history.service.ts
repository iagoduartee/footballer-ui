import { httpClient } from "@/core/api/httpClient";
import { mapPlayerMatchHistoryApi } from "@/modules/profile/services/player-profile.mappers";
import type {
  PlayerMatchHistoryPage,
  PlayerMatchHistoryPageApi,
} from "@/modules/profile/services/profile.service";

export const PLAYER_MATCH_HISTORY_PAGE_SIZE = 20;

export type PlayerMatchHistoryQuery = {
  readonly limit?: number;
  readonly cursor?: string;
};

export async function getMyPlayerMatchHistory(
  query: PlayerMatchHistoryQuery,
  signal?: AbortSignal,
): Promise<PlayerMatchHistoryPage> {
  const response = await httpClient.get<PlayerMatchHistoryPageApi>("/players/me/match-history", {
    signal,
    params: {
      limit: query.limit ?? PLAYER_MATCH_HISTORY_PAGE_SIZE,
      cursor: query.cursor,
    },
  });
  return mapPlayerMatchHistoryPageApi(response.data);
}

export async function getPublicPlayerMatchHistory(
  playerId: string,
  query: PlayerMatchHistoryQuery,
  signal?: AbortSignal,
): Promise<PlayerMatchHistoryPage> {
  const response = await httpClient.get<PlayerMatchHistoryPageApi>(
    `/players/profiles/${encodeURIComponent(playerId)}/match-history`,
    {
      signal,
      params: {
        limit: query.limit ?? PLAYER_MATCH_HISTORY_PAGE_SIZE,
        cursor: query.cursor,
      },
    },
  );
  return mapPlayerMatchHistoryPageApi(response.data);
}

function mapPlayerMatchHistoryPageApi(dto: PlayerMatchHistoryPageApi): PlayerMatchHistoryPage {
  return {
    items: dto.items.map(mapPlayerMatchHistoryApi),
    nextCursor: dto.nextCursor,
  };
}
