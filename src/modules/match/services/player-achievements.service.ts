import {
  formatAchievementLabel,
  getAchievementSortIndex,
  PLAYER_ACHIEVEMENT_CATALOG,
} from "@/shared/constants/player-achievement-catalog";
import type { AchievementHighlightBadge } from "@/shared/types/player-achievement.types";
import type { MatchDetailsPlayerAchievement } from "@/modules/match/types/match-details.types";

export { formatAchievementLabel } from "@/shared/constants/player-achievement-catalog";

export function mapAchievementsToHighlightBadges(
  achievements: readonly MatchDetailsPlayerAchievement[],
): AchievementHighlightBadge[] {
  return achievements
    .slice()
    .sort(
      (a, b) =>
        getAchievementSortIndex(a.achievementType) - getAchievementSortIndex(b.achievementType),
    )
    .map((item) => {
      const entry = PLAYER_ACHIEVEMENT_CATALOG[item.achievementType];
      return {
        id: item.achievementType,
        icon: entry.icon,
        label: formatAchievementLabel(item.achievementType, item.value),
        tone: entry.tone,
      };
    });
}
