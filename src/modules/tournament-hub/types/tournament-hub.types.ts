import type { FeedItem } from "@/modules/feed/types/feed.types";
import type { MatchStatus, TournamentStatus } from "@/modules/organizer/types/organizer.types";

import type { TeamBrandingColors } from "@/modules/team/lib/team-branding";

export type TournamentHubTeam = {
  readonly id: string;
  readonly name: string;
  readonly coachId: string;
  readonly coachName: string;
  readonly primaryColor?: string | null;
  readonly secondaryColor?: string | null;
  readonly accentColor?: string | null;
};

export type TournamentHubMatch = {
  readonly id: string;
  readonly tournamentId: string;
  readonly teamAId: string;
  readonly teamBId: string;
  readonly teamA: string;
  readonly teamB: string;
  readonly teamABranding?: TeamBrandingColors;
  readonly teamBBranding?: TeamBrandingColors;
  readonly date: string;
  readonly location: string;
  readonly status: MatchStatus;
  readonly scoreA?: number;
  readonly scoreB?: number;
};

export type TournamentHubDetail = {
  readonly id: string;
  readonly name: string;
  readonly description: string;
  readonly city: string;
  readonly state: string;
  readonly startDate: string;
  readonly endDate: string;
  readonly organizerId: string;
  readonly organizerName: string;
  readonly status: TournamentStatus;
  readonly championTeamId?: string | null;
  readonly championTeamName?: string | null;
  readonly startedAt?: string | null;
  readonly finishedAt?: string | null;
  readonly createdAt: string;
  readonly teams: readonly TournamentHubTeam[];
  readonly matches: readonly TournamentHubMatch[];
};

export type TournamentHubRankingEntry = {
  readonly playerId: string;
  readonly playerName: string;
  readonly position: string | null;
  readonly teamId: string;
  readonly teamName: string;
  readonly value: number;
};

export type TournamentHubRankings = {
  readonly scorers: readonly TournamentHubRankingEntry[];
  readonly assists: readonly TournamentHubRankingEntry[];
  readonly mvps: readonly TournamentHubRankingEntry[];
  readonly ratings: readonly TournamentHubRankingEntry[];
};

export type TournamentHubHighlightPlayer = {
  readonly playerId: string;
  readonly playerName: string;
  readonly teamId: string;
  readonly teamName: string;
  readonly rating: number;
  readonly matchLabel: string;
  readonly occurredAt: string;
};

export type TournamentHubHighlightTeam = {
  readonly teamId: string;
  readonly teamName: string;
  readonly matchCount: number;
};

export type TournamentHubHighlights = {
  readonly hotPlayer: TournamentHubRankingEntry | null;
  readonly topPerformance: TournamentHubHighlightPlayer | null;
  readonly latestMvp: TournamentHubHighlightPlayer | null;
  readonly mostActiveTeam: TournamentHubHighlightTeam | null;
};

export type TournamentHubFeedPage = {
  readonly items: readonly FeedItem[];
  readonly nextCursor: string | null;
};

export const TOURNAMENT_HUB_FEED_PAGE_SIZE = 20;

export type TournamentHubRankTab = "scorers" | "assists" | "mvps" | "ratings";
