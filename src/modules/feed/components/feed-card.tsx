import { FeedAchievementCard } from "@/modules/feed/components/feed-achievement-card";
import { FeedMatchResultCard } from "@/modules/feed/components/feed-match-result-card";
import { FeedMvpCard } from "@/modules/feed/components/feed-mvp-card";
import { FeedRatingHighlightCard } from "@/modules/feed/components/feed-rating-highlight-card";
import { FeedWinningStreakCard } from "@/modules/feed/components/feed-winning-streak-card";
import type { FeedItem } from "@/modules/feed/types/feed.types";

type FeedCardProps = {
  readonly item: FeedItem;
};

export function FeedCard({ item }: FeedCardProps) {
  switch (item.eventType) {
    case "MATCH_RESULT":
      return <FeedMatchResultCard item={item} />;
    case "MVP_EARNED":
      return <FeedMvpCard item={item} />;
    case "ACHIEVEMENT_UNLOCKED":
      return <FeedAchievementCard item={item} />;
    case "PLAYER_RATING_HIGHLIGHT":
      return <FeedRatingHighlightCard item={item} />;
    case "WINNING_STREAK":
      return <FeedWinningStreakCard item={item} />;
    default:
      return null;
  }
}
