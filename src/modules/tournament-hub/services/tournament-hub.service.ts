import { ApiError } from "@/core/api/errors";
import { httpClient } from "@/core/api/httpClient";
import type {
  TournamentHubDetailApi,
  TournamentHubFeedResponseApi,
  TournamentHubHighlightsApi,
  TournamentHubRankingsApi,
} from "@/modules/tournament-hub/types/tournament-hub.api.types";
import type {
  TournamentAward,
  TournamentPlayerParticipant,
} from "@/modules/tournament-hub/types/tournament-award.types";
import type {
  TournamentHubDetail,
  TournamentHubFeedPage,
  TournamentHubHighlights,
  TournamentHubRankings,
} from "@/modules/tournament-hub/types/tournament-hub.types";
import {
  mapTournamentHubDetailApi,
  mapTournamentHubFeedItem,
  mapTournamentHubHighlightsApi,
  mapTournamentHubRankingsApi,
} from "@/modules/tournament-hub/services/tournament-hub.mappers";
import type { TournamentStandingRow } from "@/modules/organizer/utils/league-tournament.utils";

export async function fetchTournamentHubDetail(
  tournamentId: string,
  signal?: AbortSignal,
): Promise<TournamentHubDetail | null> {
  try {
    const response = await httpClient.get<TournamentHubDetailApi>(`/tournaments/${tournamentId}`, {
      signal,
    });
    return mapTournamentHubDetailApi(response.data);
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) {
      return null;
    }
    throw error;
  }
}

export async function fetchTournamentHubRankings(
  tournamentId: string,
  signal?: AbortSignal,
): Promise<TournamentHubRankings> {
  const response = await httpClient.get<TournamentHubRankingsApi>(
    `/tournaments/${tournamentId}/rankings`,
    { signal },
  );
  return mapTournamentHubRankingsApi(response.data);
}

export async function fetchTournamentHubStandings(
  tournamentId: string,
  signal?: AbortSignal,
): Promise<readonly TournamentStandingRow[]> {
  const response = await httpClient.get<readonly TournamentStandingRow[]>(
    `/tournaments/${tournamentId}/standings`,
    { signal },
  );
  return response.data;
}

export async function fetchTournamentHubHighlights(
  tournamentId: string,
  signal?: AbortSignal,
): Promise<TournamentHubHighlights> {
  const response = await httpClient.get<TournamentHubHighlightsApi>(
    `/tournaments/${tournamentId}/highlights`,
    { signal },
  );
  return mapTournamentHubHighlightsApi(response.data);
}

export async function fetchTournamentAwards(
  tournamentId: string,
  signal?: AbortSignal,
): Promise<readonly TournamentAward[]> {
  const response = await httpClient.get<readonly TournamentAward[]>(
    `/tournaments/${tournamentId}/awards`,
    { signal },
  );
  return response.data;
}

export async function fetchTournamentPlayerParticipants(
  tournamentId: string,
  signal?: AbortSignal,
): Promise<readonly TournamentPlayerParticipant[]> {
  const response = await httpClient.get<readonly TournamentPlayerParticipant[]>(
    `/tournaments/${tournamentId}/player-participants`,
    { signal },
  );
  return response.data;
}

export async function fetchTournamentHubFeedPage(
  input: { tournamentId: string; limit: number; cursor?: string },
  signal?: AbortSignal,
): Promise<TournamentHubFeedPage> {
  const response = await httpClient.get<TournamentHubFeedResponseApi>(
    `/tournaments/${input.tournamentId}/feed`,
    {
      params: {
        limit: input.limit,
        ...(input.cursor ? { cursor: input.cursor } : {}),
      },
      signal,
    },
  );
  return {
    items: response.data.items.map(mapTournamentHubFeedItem),
    nextCursor: response.data.nextCursor,
  };
}
