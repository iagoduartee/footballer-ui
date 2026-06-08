import type { FeedEventTypeApi, FeedListCategoryApi } from "@/modules/feed/types/feed.api.types";

export type FeedEventType = FeedEventTypeApi;

export type FeedEventPriority = "HIGH" | "MEDIUM" | "LOW";

export type FeedListCategory = FeedListCategoryApi;

export type FeedActorPlayer = {
  readonly id: string;
  readonly name: string;
};

export type FeedActorTeam = {
  readonly id: string;
  readonly name: string;
};

export type FeedRelatedMatch = {
  readonly id: string;
};

export type FeedItem = {
  readonly id: string;
  readonly eventType: FeedEventType;
  readonly priority: FeedEventPriority;
  readonly occurredAt: string;
  readonly actorPlayer: FeedActorPlayer | null;
  readonly actorTeam: FeedActorTeam | null;
  readonly relatedMatch: FeedRelatedMatch | null;
  readonly payload: Record<string, unknown>;
};

export type FeedPage = {
  readonly items: readonly FeedItem[];
  readonly nextCursor: string | null;
};

export const FEED_PAGE_SIZE = 20;

export type FeedCardTone = "gold" | "primary" | "info" | "destructive" | "success";

export type FeedCardVariant = "featured" | "highlight" | "standard";
