import { formatStoredPositionLabel } from "@/components/PositionBadge";
import { PLAYER_ACHIEVEMENT_CATALOG } from "@/shared/constants/player-achievement-catalog";
import type { PlayerProfile } from "@/modules/profile/services/profile.service";
import type { CareerStatsCardPayload } from "@/modules/media-studio/types/social-card.types";

export function buildCareerStatsCardPayload(profile: PlayerProfile): CareerStatsCardPayload {
  const mvpEntry = profile.achievementTotals.find(
    (item) => item.achievementType === "MATCH_MVP",
  );

  const highlights = profile.achievementTotals
    .filter((item) => item.achievementType !== "MATCH_MVP" && item.count > 0)
    .slice(0, 4)
    .map((item) => ({
      label: PLAYER_ACHIEVEMENT_CATALOG[item.achievementType].shortLabel,
    }));

  return {
    playerName: profile.player.user.name,
    position: formatStoredPositionLabel(profile.player.position),
    matchesPlayed: profile.stats.matchesPlayed,
    totalGoals: profile.stats.totalGoals,
    totalAssists: profile.stats.totalAssists,
    averageRating: profile.stats.averageRating,
    bestRating: profile.stats.bestRating,
    mvpCount: mvpEntry?.count ?? 0,
    highlights,
  };
}

export function isCareerStatsCardAvailable(profile: PlayerProfile): boolean {
  return profile.stats.matchesPlayed > 0;
}
