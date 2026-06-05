import type { LucideIcon } from "lucide-react";

export type PlayerAchievementType =
  | "MATCH_MVP"
  | "ELITE_PERFORMANCE"
  | "GOAL_CONTRIBUTION"
  | "MATCH_TOP_SCORER"
  | "PLAYMAKER"
  | "CLEAN_MATCH"
  | "ABOVE_AVERAGE"
  | "MATCH_WINNER"
  | "DEFENSIVE_WALL"
  | "STAR_PERFORMANCE";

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
