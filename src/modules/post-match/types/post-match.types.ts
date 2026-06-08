import type { PlayerAchievementType } from "@/shared/types/player-achievement.types";

export type PostMatchResult = "W" | "D" | "L";

export type PostMatchAchievement = {
  readonly achievementType: PlayerAchievementType;
  readonly value: number | null;
};

export type PostMatchProgression = {
  readonly previousAverageRating: number | null;
  readonly currentAverageRating: number | null;
  readonly averageRatingIncreased: boolean;
  readonly isNewHighestRating: boolean;
  readonly highRatingStreakCount: number | null;
  readonly winningStreakCount: number | null;
};

export type PostMatchExperience = {
  readonly id: string;
  readonly matchId: string;
  readonly performanceTitle: string;
  readonly playerName: string;
  readonly playerTeamName: string;
  readonly opponentTeamName: string;
  readonly scoreFor: number;
  readonly scoreAgainst: number;
  readonly result: PostMatchResult;
  readonly tournamentName: string;
  readonly matchDate: string | null;
  readonly rating: number | null;
  readonly isMvp: boolean;
  readonly goals: number;
  readonly assists: number;
  readonly yellowCards: number;
  readonly hasCleanSheet: boolean;
  readonly achievements: readonly PostMatchAchievement[];
  readonly progression: PostMatchProgression;
};
