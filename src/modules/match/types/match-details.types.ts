import type { Position } from "@/shared/types";
import type { PlayerAchievementType } from "@/shared/types/player-achievement.types";

export type { PlayerAchievementType };

export type MatchDetailsStatus = "FINISHED" | "CREATED" | "AWAITING_EVALUATIONS";

export type MatchDetailsTeam = {
  readonly id: string;
  readonly name: string;
  readonly short: string;
  readonly primaryColor?: string | null;
  readonly secondaryColor?: string | null;
  readonly accentColor?: string | null;
};

export type MatchDetailsMvp = {
  readonly playerId: string;
  readonly name: string;
  readonly teamName: string;
  readonly rating: number;
};

export type MatchDetailsPlayerAchievement = {
  readonly achievementType: PlayerAchievementType;
  readonly value: number | null;
};

export type MatchDetailsMyPlayer = {
  readonly name: string;
  readonly teamId: string;
  readonly teamName: string;
  readonly rating: number;
  readonly achievements: readonly MatchDetailsPlayerAchievement[];
};

export type MatchDetailsPlayerPerformance = {
  readonly id: string;
  readonly name: string;
  readonly teamId: string;
  readonly position?: Position;
  readonly number: number;
  readonly played: boolean;
  readonly goals: number;
  readonly assists: number;
  readonly yellowCards: number;
  readonly redCards: number;
  readonly rating: number;
  readonly isMvp: boolean;
  readonly coachFeedback?: string;
};

export type MatchDetails = {
  readonly id: string;
  readonly tournamentId: string;
  readonly tournamentName: string;
  readonly date: string;
  readonly location: string;
  readonly status: MatchDetailsStatus;
  readonly teamA: MatchDetailsTeam;
  readonly teamB: MatchDetailsTeam;
  readonly scoreA: number;
  readonly scoreB: number;
  readonly mvp: MatchDetailsMvp | null;
  readonly teamAPlayers: MatchDetailsPlayerPerformance[];
  readonly teamBPlayers: MatchDetailsPlayerPerformance[];
  readonly myPlayer?: MatchDetailsMyPlayer | null;
};
