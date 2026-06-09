import { readFeedNumber, readFeedString } from "@/modules/feed/utils/feed-payload.utils";
import { isPlayerAchievementType } from "@/shared/constants/player-achievement-catalog";
import type { PlayerAchievementType } from "@/shared/types/player-achievement.types";

export type FeedAchievementHeadline = {
  readonly lead: string;
  readonly highlight: string;
};

export function buildFeedAchievementHeadline(
  playerName: string,
  payload: Record<string, unknown>,
): FeedAchievementHeadline {
  const achievementType = readFeedString(payload, "achievementType");
  const value = readFeedNumber(payload, "value");

  if (achievementType && isPlayerAchievementType(achievementType)) {
    return buildHeadlineForType(playerName, achievementType, value);
  }

  return {
    lead: `${playerName} teve um `,
    highlight: "grande destaque na partida",
  };
}

function buildHeadlineForType(
  playerName: string,
  achievementType: PlayerAchievementType,
  value: number | null,
): FeedAchievementHeadline {
  switch (achievementType) {
    case "HAT_TRICK":
      return { lead: `${playerName} marcou um `, highlight: "hat-trick" };
    case "PLAYMAKER":
      if (value != null && value > 0) {
        const assistsLabel = value === 1 ? "assistência" : "assistências";
        return {
          lead: `${playerName} deu `,
          highlight: `${value} ${assistsLabel} na partida`,
        };
      }
      return { lead: `${playerName} foi `, highlight: "garçom da partida" };
    case "ELITE_PERFORMANCE":
      return { lead: `${playerName} teve `, highlight: "performance de elite" };
    case "CLEAN_SHEET":
      return { lead: `${playerName} fez `, highlight: "clean sheet" };
    default:
      return {
        lead: `${playerName} teve um `,
        highlight: "grande destaque na partida",
      };
  }
}

export function formatFeedAchievementSubtitle(payload: Record<string, unknown>): string {
  const parts: string[] = [];

  const teamAName = readFeedString(payload, "teamAName");
  const teamBName = readFeedString(payload, "teamBName");
  const teamAScore = readFeedNumber(payload, "teamAScore");
  const teamBScore = readFeedNumber(payload, "teamBScore");

  if (
    teamAName &&
    teamBName &&
    teamAScore != null &&
    teamBScore != null
  ) {
    parts.push(`${teamAName} ${teamAScore} x ${teamBScore} ${teamBName}`);
  }

  const tournamentName = readFeedString(payload, "tournamentName");
  if (tournamentName) {
    parts.push(tournamentName);
  }

  return parts.join(" · ");
}
