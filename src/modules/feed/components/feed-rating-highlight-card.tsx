import { TrendingUp } from "lucide-react";
import { FeedCardShell } from "@/modules/feed/components/feed-card-shell";
import { FeedPlayerProfileLink } from "@/modules/feed/components/feed-player-profile-link";
import type { FeedItem } from "@/modules/feed/types/feed.types";
import { formatFeedTimestamp } from "@/modules/feed/utils/format-feed-timestamp";
import { getFeedItemHref } from "@/modules/feed/utils/get-feed-item-href";
import { readFeedNumber, readFeedString } from "@/modules/feed/utils/feed-payload.utils";

type FeedRatingHighlightCardProps = {
  readonly item: FeedItem;
};

export function FeedRatingHighlightCard({ item }: FeedRatingHighlightCardProps) {
  const playerName =
    item.actorPlayer?.name ?? readFeedString(item.payload, "playerName") ?? "Jogador";
  const averageRating = readFeedNumber(item.payload, "averageRating");
  const ratingLabel = averageRating != null ? averageRating.toFixed(1) : "8.0";
  const title = `${playerName} alcançou média ${ratingLabel}`;

  return (
    <FeedCardShell
      icon={TrendingUp}
      tone="info"
      title={title}
      timestamp={formatFeedTimestamp(item.occurredAt)}
      href={getFeedItemHref(item)}
      action={
        item.actorPlayer ? <FeedPlayerProfileLink playerId={item.actorPlayer.id} /> : undefined
      }
    />
  );
}
