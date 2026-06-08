import type { FeedItem } from "@/modules/feed/types/feed.types";
import { readFeedString } from "@/modules/feed/utils/feed-payload.utils";

const GLOBAL_FEED_ACHIEVEMENT_TYPES = new Set([
  "ELITE_PERFORMANCE",
  "HAT_TRICK",
  "PLAYMAKER",
  "CLEAN_SHEET",
]);

const DEPRECATED_EVENT_TYPES = new Set([
  "PLAYER_RATING_HIGHLIGHT",
  "WINNING_STREAK",
  "HIGH_PERFORMANCE_MATCH",
]);

export function isCuratedFeedItem(item: FeedItem): boolean {
  if (item.priority === "LOW" || DEPRECATED_EVENT_TYPES.has(item.eventType)) {
    return false;
  }
  if (item.eventType !== "ACHIEVEMENT_UNLOCKED") {
    return true;
  }
  const achievementType = readFeedString(item.payload, "achievementType");
  return (
    achievementType != null && GLOBAL_FEED_ACHIEVEMENT_TYPES.has(achievementType)
  );
}
