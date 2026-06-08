import { httpClient } from "@/core/api/httpClient";
import type { FeedItem, FeedListCategory, FeedPage } from "@/modules/feed/types/feed.types";
import type {
  FeedItemApi,
  ListFeedResponseApi,
} from "@/modules/feed/types/feed.api.types";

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

export async function fetchFeedPage(
  input: { limit: number; cursor?: string; category: FeedListCategory },
  signal?: AbortSignal,
): Promise<FeedPage> {
  const response = await httpClient.get<ListFeedResponseApi>("/feed", {
    params: {
      limit: input.limit,
      category: input.category === "ALL" ? undefined : input.category,
      ...(input.cursor ? { cursor: input.cursor } : {}),
    },
    signal,
  });
  return {
    items: response.data.items.map(mapFeedItem),
    nextCursor: response.data.nextCursor,
  };
}
