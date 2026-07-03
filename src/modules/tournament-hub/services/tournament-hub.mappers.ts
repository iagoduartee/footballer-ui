import type { FeedItem } from "@/modules/feed/types/feed.types";
import type { FeedItemApi } from "@/modules/feed/types/feed.api.types";
import type { MatchStatus, TournamentStatus } from "@/modules/organizer/types/organizer.types";
import type {
  TournamentHubDetailApi,
  TournamentHubHighlightPlayerApi,
  TournamentHubHighlightTeamApi,
  TournamentHubHighlightsApi,
  TournamentHubMatchApi,
  TournamentHubRankingEntryApi,
  TournamentHubRankingsApi,
  TournamentHubTeamApi,
} from "@/modules/tournament-hub/types/tournament-hub.api.types";
import type {
  TournamentHubDetail,
  TournamentHubHighlightPlayer,
  TournamentHubHighlightTeam,
  TournamentHubHighlights,
  TournamentHubMatch,
  TournamentHubRankingEntry,
  TournamentHubRankings,
  TournamentHubTeam,
} from "@/modules/tournament-hub/types/tournament-hub.types";

function mapTournamentStatus(status: string | undefined): TournamentStatus {
  const normalized = status?.trim().toUpperCase().replace(/\s+/g, "_");
  if (normalized === "IN_PROGRESS") return "In Progress";
  if (normalized === "FINISHED") return "Finished";
  if (normalized === "UPCOMING") return "Upcoming";
  if (normalized === "CANCELED" || normalized === "CANCELLED") return "Canceled";
  if (normalized === "DRAFT") return "Draft";
  if (
    status === "In Progress" ||
    status === "Finished" ||
    status === "Canceled" ||
    status === "Draft" ||
    status === "Upcoming"
  ) {
    return status;
  }
  return "Draft";
}

function mapMatchStatus(status: string | undefined | null): MatchStatus {
  const normalized = status?.trim().toUpperCase().replace(/\s+/g, "_");
  if (normalized === "FINISHED" || normalized === "COMPLETED") return "Finished";
  if (normalized === "CANCELLED" || normalized === "CANCELED") return "Cancelled";
  if (normalized === "POSTPONED" || normalized === "DELAYED") return "Scheduled";
  if (normalized === "SCHEDULED" || normalized === "CREATED") return "Scheduled";
  if (
    status === "Scheduled" ||
    status === "Finished" ||
    status === "Cancelled"
  ) {
    return status;
  }
  return "Scheduled";
}

function mapTeam(api: TournamentHubTeamApi): TournamentHubTeam {
  return {
    id: api.id,
    name: api.name,
    coachId: api.coach.id,
    coachName: api.coach.name,
    primaryColor: api.primaryColor ?? null,
    secondaryColor: api.secondaryColor ?? null,
    accentColor: api.accentColor ?? null,
  };
}

function mapMatch(api: TournamentHubMatchApi, fallbackTournamentId: string): TournamentHubMatch | null {
  const teamA = api.teamA?.name?.trim();
  const teamB = api.teamB?.name?.trim();
  const date = api.matchDate ?? undefined;
  const location = api.location?.trim() ?? "";
  if (!api.id || !teamA || !teamB || !date || !location) {
    return null;
  }
  const teamAId = api.teamA?.id?.trim();
  const teamBId = api.teamB?.id?.trim();
  if (!teamAId || !teamBId) {
    return null;
  }
  return {
    id: api.id,
    tournamentId: api.tournamentId ?? fallbackTournamentId,
    teamAId,
    teamBId,
    teamA,
    teamB,
    teamABranding: {
      primaryColor: api.teamA.primaryColor ?? null,
      secondaryColor: api.teamA.secondaryColor ?? null,
      accentColor: api.teamA.accentColor ?? null,
    },
    teamBBranding: {
      primaryColor: api.teamB.primaryColor ?? null,
      secondaryColor: api.teamB.secondaryColor ?? null,
      accentColor: api.teamB.accentColor ?? null,
    },
    date,
    location,
    status: mapMatchStatus(api.status),
    scoreA: api.teamAScore ?? undefined,
    scoreB: api.teamBScore ?? undefined,
  };
}

function mapRankingEntry(api: TournamentHubRankingEntryApi): TournamentHubRankingEntry {
  return {
    playerId: api.playerId,
    playerName: api.playerName,
    position: api.position,
    teamId: api.teamId,
    teamName: api.teamName,
    value: api.value,
  };
}

function mapHighlightPlayer(api: TournamentHubHighlightPlayerApi): TournamentHubHighlightPlayer {
  return {
    playerId: api.playerId,
    playerName: api.playerName,
    teamId: api.teamId,
    teamName: api.teamName,
    rating: api.rating,
    matchLabel: api.matchLabel,
    occurredAt: api.occurredAt,
  };
}

function mapHighlightTeam(api: TournamentHubHighlightTeamApi): TournamentHubHighlightTeam {
  return {
    teamId: api.teamId,
    teamName: api.teamName,
    matchCount: api.matchCount,
  };
}

export function mapTournamentHubDetailApi(api: TournamentHubDetailApi): TournamentHubDetail {
  const teams = (api.participatingTeams ?? []).map(mapTeam);
  const matches = (api.matches ?? [])
    .map((item) => mapMatch(item, api.id))
    .filter((item): item is TournamentHubMatch => item != null);
  return {
    id: api.id,
    name: api.name,
    description: api.description,
    city: api.city,
    state: api.state,
    startDate: api.startDate,
    endDate: api.endDate,
    organizerId: api.organizerId,
    organizerName: api.organizerName ?? "Organizador",
    status: mapTournamentStatus(api.status),
    championTeamId: api.championTeamId ?? null,
    championTeamName: api.championTeamName ?? null,
    startedAt: api.startedAt ?? null,
    finishedAt: api.finishedAt ?? null,
    createdAt: api.createdAt,
    teams,
    matches,
  };
}

export function mapTournamentHubRankingsApi(api: TournamentHubRankingsApi): TournamentHubRankings {
  return {
    scorers: api.scorers.map(mapRankingEntry),
    assists: api.assists.map(mapRankingEntry),
    mvps: api.mvps.map(mapRankingEntry),
    ratings: api.ratings.map(mapRankingEntry),
  };
}

export function mapTournamentHubHighlightsApi(api: TournamentHubHighlightsApi): TournamentHubHighlights {
  return {
    hotPlayer: api.hotPlayer ? mapRankingEntry(api.hotPlayer) : null,
    topPerformance: api.topPerformance ? mapHighlightPlayer(api.topPerformance) : null,
    latestMvp: api.latestMvp ? mapHighlightPlayer(api.latestMvp) : null,
    mostActiveTeam: api.mostActiveTeam ? mapHighlightTeam(api.mostActiveTeam) : null,
  };
}

export function mapTournamentHubFeedItem(item: FeedItemApi): FeedItem {
  return {
    id: item.id,
    eventType: item.eventType,
    priority: item.priority ?? "MEDIUM",
    occurredAt: item.occurredAt,
    actorPlayer: item.actorPlayer,
    actorTeam: item.actorTeam,
    relatedMatch: item.relatedMatch,
    payload: item.payload,
  };
}
