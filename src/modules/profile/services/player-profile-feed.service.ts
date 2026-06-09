import { httpClient } from "@/core/api/httpClient";
import type { FeedItem, FeedPage } from "@/modules/feed/types/feed.types";
import type { FeedItemApi, ListFeedResponseApi } from "@/modules/feed/types/feed.api.types";

export const PLAYER_PROFILE_FEED_PAGE_SIZE = 20;

function mapFeedItem(item: FeedItemApi): FeedItem {
  return {
    id: item.id,
    eventType: item.eventType,
    priority: item.priority ?? "MEDIUM",
    occurredAt: item.occurredAt,
    actorPlayer: item.actorPlayer,
    actorTeam: item.actorTeam,
    relatedMatch: item.relatedMatch,
    payload: item.payload,
  };
}

export async function fetchPlayerProfileFeedPage(
  input: { playerId: string; limit: number; cursor?: string },
  signal?: AbortSignal,
): Promise<FeedPage> {
  const response = await httpClient.get<ListFeedResponseApi>(
    `/players/profiles/${input.playerId}/feed`,
    {
      params: {
        limit: input.limit,
        ...(input.cursor ? { cursor: input.cursor } : {}),
      },
      signal,
    },
  );
  return {
    items: response.data.items.map(mapFeedItem),
    nextCursor: response.data.nextCursor,
  };
}
