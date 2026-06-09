import type { FeedItem } from "@/modules/feed/types/feed.types";
import { readFeedString } from "@/modules/feed/utils/feed-payload.utils";
import { entityPaths } from "@/shared/navigation/entity-paths";

function resolveMatchId(item: FeedItem): string | null {
  return item.relatedMatch?.id ?? readFeedString(item.payload, "matchId");
}

export function getFeedItemHref(item: FeedItem): string | null {
  const matchId = resolveMatchId(item);

  switch (item.eventType) {
    case "MATCH_RESULT":
      return matchId ? entityPaths.match(matchId) : null;
    case "MVP_EARNED":
      if (matchId) {
        return entityPaths.match(matchId);
      }
      return item.actorPlayer ? entityPaths.player(item.actorPlayer.id) : null;
    case "ACHIEVEMENT_UNLOCKED":
      if (item.actorPlayer) {
        return entityPaths.player(item.actorPlayer.id);
      }
      return matchId ? entityPaths.match(matchId) : null;
    case "PLAYER_RATING_HIGHLIGHT":
      return item.actorPlayer ? entityPaths.player(item.actorPlayer.id) : null;
    case "WINNING_STREAK":
      if (item.actorTeam?.id) {
        return entityPaths.team(item.actorTeam.id);
      }
      return item.actorPlayer ? entityPaths.player(item.actorPlayer.id) : null;
    case "HIGH_PERFORMANCE_MATCH":
      if (matchId) {
        return entityPaths.match(matchId);
      }
      return item.actorPlayer ? entityPaths.player(item.actorPlayer.id) : null;
    case "TOURNAMENT_CHAMPION": {
      const tournamentId = readFeedString(item.payload, "tournamentId");
      return tournamentId ? entityPaths.tournament(tournamentId) : null;
    }
    case "TOURNAMENT_BEST_PLAYER":
    case "TOURNAMENT_TOP_SCORER":
    case "TOURNAMENT_TOP_ASSIST": {
      const tournamentId = readFeedString(item.payload, "tournamentId");
      if (item.actorPlayer) {
        return entityPaths.player(item.actorPlayer.id);
      }
      return tournamentId ? entityPaths.tournament(tournamentId) : null;
    }
    default:
      return null;
  }
}
