import type { FeedItemApi, ListFeedResponseApi } from "@/modules/feed/types/feed.api.types";

export type TournamentHubTeamApi = {
  readonly id: string;
  readonly name: string;
  readonly primaryColor?: string | null;
  readonly secondaryColor?: string | null;
  readonly accentColor?: string | null;
  readonly coach: {
    readonly id: string;
    readonly name: string;
  };
};

export type TournamentHubMatchApi = {
  readonly id: string;
  readonly tournamentId: string;
  readonly teamA: TournamentHubTeamApi;
  readonly teamB: TournamentHubTeamApi;
  readonly matchDate: string | null;
  readonly location: string | null;
  readonly teamAScore: number | null;
  readonly teamBScore: number | null;
  readonly status: string | null;
};

export type TournamentHubDetailApi = {
  readonly id: string;
  readonly name: string;
  readonly description: string;
  readonly city: string;
  readonly state: string;
  readonly startDate: string;
  readonly endDate: string;
  readonly organizerId: string;
  readonly organizerName?: string;
  readonly status: string;
  readonly championTeamId?: string | null;
  readonly championTeamName?: string | null;
  readonly startedAt?: string | null;
  readonly finishedAt?: string | null;
  readonly createdAt: string;
  readonly participatingTeams: readonly TournamentHubTeamApi[];
  readonly matches: readonly TournamentHubMatchApi[];
};

export type TournamentHubRankingEntryApi = {
  readonly playerId: string;
  readonly playerName: string;
  readonly position: string | null;
  readonly teamId: string;
  readonly teamName: string;
  readonly value: number;
};

export type TournamentHubRankingsApi = {
  readonly scorers: readonly TournamentHubRankingEntryApi[];
  readonly assists: readonly TournamentHubRankingEntryApi[];
  readonly mvps: readonly TournamentHubRankingEntryApi[];
  readonly ratings: readonly TournamentHubRankingEntryApi[];
};

export type TournamentHubHighlightPlayerApi = {
  readonly playerId: string;
  readonly playerName: string;
  readonly teamId: string;
  readonly teamName: string;
  readonly rating: number;
  readonly matchLabel: string;
  readonly occurredAt: string;
};

export type TournamentHubHighlightTeamApi = {
  readonly teamId: string;
  readonly teamName: string;
  readonly matchCount: number;
};

export type TournamentHubHighlightsApi = {
  readonly hotPlayer: TournamentHubRankingEntryApi | null;
  readonly topPerformance: TournamentHubHighlightPlayerApi | null;
  readonly latestMvp: TournamentHubHighlightPlayerApi | null;
  readonly mostActiveTeam: TournamentHubHighlightTeamApi | null;
};

export type TournamentHubFeedResponseApi = ListFeedResponseApi;
export type TournamentHubFeedItemApi = FeedItemApi;
