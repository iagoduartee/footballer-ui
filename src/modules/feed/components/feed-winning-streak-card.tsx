import { Flame } from "lucide-react";
import { FeedCardShell } from "@/modules/feed/components/feed-card-shell";
import { FeedPlayerProfileLink } from "@/modules/feed/components/feed-player-profile-link";
import type { FeedItem } from "@/modules/feed/types/feed.types";
import { formatFeedTimestamp } from "@/modules/feed/utils/format-feed-timestamp";
import { getFeedItemHref } from "@/modules/feed/utils/get-feed-item-href";
import { readFeedNumber, readFeedString } from "@/modules/feed/utils/feed-payload.utils";

type FeedWinningStreakCardProps = {
  readonly item: FeedItem;
};

export function FeedWinningStreakCard({ item }: FeedWinningStreakCardProps) {
  const playerName =
    item.actorPlayer?.name ?? readFeedString(item.payload, "playerName") ?? "Jogador";
  const streakCount = readFeedNumber(item.payload, "streakCount") ?? 3;
  const title = `${playerName} está em sequência de ${streakCount} vitórias`;

  return (
    <FeedCardShell
      icon={Flame}
      tone="gold"
      title={title}
      timestamp={formatFeedTimestamp(item.occurredAt)}
      href={getFeedItemHref(item)}
      action={
        item.actorPlayer ? <FeedPlayerProfileLink playerId={item.actorPlayer.id} /> : undefined
      }
    />
  );
}
