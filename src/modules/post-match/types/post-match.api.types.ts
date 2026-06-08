import type { PlayerAchievementType } from "@/shared/types/player-achievement.types";
import type { PostMatchResult } from "@/modules/post-match/types/post-match.types";

export type PostMatchExperienceAchievementApi = {
  readonly achievementType: PlayerAchievementType;
  readonly value: number | null;
};

export type PostMatchExperienceProgressionApi = {
  readonly previousAverageRating: number | null;
  readonly currentAverageRating: number | null;
  readonly averageRatingIncreased: boolean;
  readonly isNewHighestRating: boolean;
  readonly highRatingStreakCount: number | null;
  readonly winningStreakCount: number | null;
};

export type PostMatchExperienceApi = {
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
  readonly achievements: readonly PostMatchExperienceAchievementApi[];
  readonly progression: PostMatchExperienceProgressionApi;
};
