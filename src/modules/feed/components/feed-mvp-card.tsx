import { Star } from "lucide-react";
import { FeedCardShell } from "@/modules/feed/components/feed-card-shell";
import { FeedPlayerProfileLink } from "@/modules/feed/components/feed-player-profile-link";
import type { FeedItem } from "@/modules/feed/types/feed.types";
import { formatFeedTimestamp } from "@/modules/feed/utils/format-feed-timestamp";
import { getFeedItemHref } from "@/modules/feed/utils/get-feed-item-href";
import { readFeedNumber, readFeedString } from "@/modules/feed/utils/feed-payload.utils";

type FeedMvpCardProps = {
  readonly item: FeedItem;
};

export function FeedMvpCard({ item }: FeedMvpCardProps) {
  const playerName =
    item.actorPlayer?.name ?? readFeedString(item.payload, "playerName") ?? "Jogador";
  const teamName = readFeedString(item.payload, "teamName");
  const opponentTeamName = readFeedString(item.payload, "opponentTeamName");
  const rating = readFeedNumber(item.payload, "rating");
  const ratingLabel = rating != null ? rating.toFixed(1) : "—";
  const title = `${playerName} foi eleito MVP da partida`;
  const subtitle = opponentTeamName
    ? `Nota ${ratingLabel} contra ${opponentTeamName}${teamName ? ` · ${teamName}` : ""}`
    : `Nota ${ratingLabel}${teamName ? ` · ${teamName}` : ""}`;

  return (
    <FeedCardShell
      icon={Star}
      tone="gold"
      variant="highlight"
      title={title}
      subtitle={subtitle}
      timestamp={formatFeedTimestamp(item.occurredAt)}
      href={getFeedItemHref(item)}
      action={
        item.actorPlayer ? <FeedPlayerProfileLink playerId={item.actorPlayer.id} /> : undefined
      }
    />
  );
}
