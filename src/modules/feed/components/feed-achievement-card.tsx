import { Award } from "lucide-react";
import { FeedCardShell } from "@/modules/feed/components/feed-card-shell";
import { FeedPlayerProfileLink } from "@/modules/feed/components/feed-player-profile-link";
import type { FeedItem } from "@/modules/feed/types/feed.types";
import type { FeedCardTone } from "@/modules/feed/types/feed.types";
import { formatFeedTimestamp } from "@/modules/feed/utils/format-feed-timestamp";
import { getFeedItemHref } from "@/modules/feed/utils/get-feed-item-href";
import { readFeedString } from "@/modules/feed/utils/feed-payload.utils";
import {
  isPlayerAchievementType,
  PLAYER_ACHIEVEMENT_CATALOG,
} from "@/shared/constants/player-achievement-catalog";

type FeedAchievementCardProps = {
  readonly item: FeedItem;
};

const ACHIEVEMENT_TONE_MAP: Record<string, FeedCardTone> = {
  gold: "gold",
  primary: "primary",
  info: "info",
  destructive: "destructive",
  success: "success",
};

export function FeedAchievementCard({ item }: FeedAchievementCardProps) {
  const playerName =
    item.actorPlayer?.name ?? readFeedString(item.payload, "playerName") ?? "Jogador";
  const achievementType = readFeedString(item.payload, "achievementType");
  const achievementLabel =
    achievementType && isPlayerAchievementType(achievementType)
      ? PLAYER_ACHIEVEMENT_CATALOG[achievementType].shortLabel
      : "conquista rara";
  const tone =
    achievementType && isPlayerAchievementType(achievementType)
      ? ACHIEVEMENT_TONE_MAP[PLAYER_ACHIEVEMENT_CATALOG[achievementType].tone] ?? "gold"
      : "gold";
  const title = `${playerName} desbloqueou ${achievementLabel}`;
  const subtitle = "Conquista importante na rede Footballer+";

  return (
    <FeedCardShell
      icon={Award}
      tone={tone}
      variant="standard"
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
