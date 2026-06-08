import type { LucideIcon } from "lucide-react";

export type PlayerAchievementType =
  | "MATCH_MVP"
  | "ELITE_PERFORMANCE"
  | "STRONG_PERFORMANCE"
  | "HAT_TRICK"
  | "MATCH_GOALS"
  | "GOAL_CONTRIBUTION"
  | "PLAYMAKER"
  | "CLEAN_SHEET"
  | "CLEAN_MATCH"
  | "ABOVE_AVERAGE"
  | "MATCH_WINNER";

export type AchievementHighlightBadgeTone =
  | "gold"
  | "primary"
  | "info"
  | "success"
  | "destructive";

export type AchievementHighlightBadge = {
  readonly id: string;
  readonly icon: LucideIcon;
  readonly label: string;
  readonly tone: AchievementHighlightBadgeTone;
};

export type PlayerAchievementTotal = {
  readonly achievementType: PlayerAchievementType;
  readonly count: number;
};
