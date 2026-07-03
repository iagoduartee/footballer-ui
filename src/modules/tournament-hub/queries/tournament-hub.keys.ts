import { TOURNAMENT_HUB_FEED_PAGE_SIZE } from "@/modules/tournament-hub/types/tournament-hub.types";

export const tournamentHubKeys = {
  all: ["tournament-hub"] as const,
  detail: (tournamentId: string) => [...tournamentHubKeys.all, "detail", tournamentId] as const,
  rankings: (tournamentId: string) =>
    [...tournamentHubKeys.all, "rankings", tournamentId] as const,
  highlights: (tournamentId: string) =>
    [...tournamentHubKeys.all, "highlights", tournamentId] as const,
  feed: (tournamentId: string) =>
    [...tournamentHubKeys.all, "feed", tournamentId, TOURNAMENT_HUB_FEED_PAGE_SIZE] as const,
  awards: (tournamentId: string) =>
    [...tournamentHubKeys.all, "awards", tournamentId] as const,
  standings: (tournamentId: string) =>
    [...tournamentHubKeys.all, "standings", tournamentId] as const,
};
