import {
  formatAchievementTotalCompactLabel,
  PLAYER_ACHIEVEMENT_CATALOG,
} from "@/shared/constants/player-achievement-catalog";
import { PlayerAchievementBadge } from "@/shared/components/player-achievement-badge";
import type { PlayerAchievementTotal } from "@/shared/types/player-achievement.types";

type PlayerProfileAchievementsSectionProps = {
  readonly achievementTotals: readonly PlayerAchievementTotal[];
};

export function PlayerProfileAchievementsSection({
  achievementTotals,
}: PlayerProfileAchievementsSectionProps) {
  if (achievementTotals.length === 0) {
    return null;
  }

  return (
    <section className="mt-6 rounded-xl border border-border bg-card p-5">
      <h2 className="font-display text-sm font-semibold uppercase tracking-wider text-muted-foreground">
        Conquistas
      </h2>
      <div className="mt-3 flex flex-wrap gap-2">
        {achievementTotals.map((item) => {
          const entry = PLAYER_ACHIEVEMENT_CATALOG[item.achievementType];

          return (
            <PlayerAchievementBadge
              key={item.achievementType}
              id={item.achievementType}
              icon={entry.icon}
              tone={entry.tone}
              variant="compact"
              label={formatAchievementTotalCompactLabel(item.achievementType, item.count)}
            />
          );
        })}
      </div>
    </section>
  );
}
