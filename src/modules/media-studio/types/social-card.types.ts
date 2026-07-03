import type { MatchSharePayload } from "@/modules/match/types/match-share.types";

export type SocialCardFormat = "story" | "feed";

export type SocialCardType = "career-stats" | "last-match" | "team-performance";

export type CareerStatsCardPayload = {
  readonly playerName: string;
  readonly position: string;
  readonly matchesPlayed: number;
  readonly totalGoals: number;
  readonly totalAssists: number;
  readonly averageRating: number;
  readonly bestRating: number | null;
  readonly mvpCount: number;
  readonly highlights: readonly { readonly label: string }[];
};

export type TeamPerformanceCardPayload = {
  readonly playerName: string;
  readonly position: string;
  /** TODO: wire from API roster when available */
  readonly shirtNumber: number | null;
  readonly teamName: string;
  readonly teamInitials: string;
  readonly primaryColor: string | null;
  readonly secondaryColor: string | null;
  readonly accentColor: string | null;
  readonly matchesPlayed: number;
  readonly totalGoals: number;
  readonly totalAssists: number;
  readonly averageRating: number | null;
  readonly bestRating: number | null;
  readonly mvpCount: number;
};

export type MediaCardTeamSummary = {
  readonly id: string;
  readonly name: string;
  readonly primaryColor: string | null;
  readonly secondaryColor: string | null;
  readonly accentColor: string | null;
  readonly matchesPlayed: number;
};

export type MediaCardTeamPerformance = {
  readonly playerName: string;
  readonly playerPosition: string | null;
  readonly team: {
    readonly id: string;
    readonly name: string;
    readonly primaryColor: string | null;
    readonly secondaryColor: string | null;
    readonly accentColor: string | null;
  };
  readonly stats: {
    readonly matchesPlayed: number;
    readonly totalGoals: number;
    readonly totalAssists: number;
    readonly averageRating: number | null;
    readonly bestRating: number | null;
    readonly mvpCount: number;
  };
};

export type SocialCardPayload =
  | { readonly type: "career-stats"; readonly data: CareerStatsCardPayload }
  | { readonly type: "last-match"; readonly data: MatchSharePayload }
  | { readonly type: "team-performance"; readonly data: TeamPerformanceCardPayload };
