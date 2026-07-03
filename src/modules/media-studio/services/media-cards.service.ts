import { httpClient } from "@/core/api/httpClient";
import type { PostMatchExperienceApi } from "@/modules/post-match/types/post-match.api.types";
import type { PostMatchExperience } from "@/modules/post-match/types/post-match.types";
import type {
  MediaCardTeamPerformance,
  MediaCardTeamSummary,
} from "@/modules/media-studio/types/social-card.types";

function mapPostMatchExperience(dto: PostMatchExperienceApi): PostMatchExperience {
  return {
    id: dto.id,
    matchId: dto.matchId,
    performanceTitle: dto.performanceTitle,
    playerName: dto.playerName,
    playerTeamName: dto.playerTeamName,
    opponentTeamName: dto.opponentTeamName,
    scoreFor: dto.scoreFor,
    scoreAgainst: dto.scoreAgainst,
    result: dto.result,
    tournamentName: dto.tournamentName,
    matchDate: dto.matchDate,
    rating: dto.rating,
    isMvp: dto.isMvp,
    goals: dto.goals,
    assists: dto.assists,
    yellowCards: dto.yellowCards,
    hasCleanSheet: dto.hasCleanSheet,
    achievements: dto.achievements,
    progression: dto.progression,
  };
}

export async function fetchLastMatchMediaCard(
  signal?: AbortSignal,
): Promise<PostMatchExperience | null> {
  const response = await httpClient.get<PostMatchExperienceApi | null>(
    "/players/me/media-cards/last-match",
    { signal },
  );
  if (!response.data) {
    return null;
  }
  return mapPostMatchExperience(response.data);
}

export async function fetchMediaCardTeams(
  signal?: AbortSignal,
): Promise<readonly MediaCardTeamSummary[]> {
  const response = await httpClient.get<readonly MediaCardTeamSummary[]>(
    "/players/me/media-cards/teams",
    { signal },
  );
  return response.data;
}

export async function fetchTeamPerformanceMediaCard(
  teamId: string,
  signal?: AbortSignal,
): Promise<MediaCardTeamPerformance> {
  const response = await httpClient.get<MediaCardTeamPerformance>(
    `/players/me/media-cards/teams/${encodeURIComponent(teamId)}`,
    { signal },
  );
  return response.data;
}
