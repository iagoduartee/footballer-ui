import { httpClient } from "@/core/api/httpClient";
import type { PostMatchExperienceApi } from "@/modules/post-match/types/post-match.api.types";
import type { PostMatchExperience } from "@/modules/post-match/types/post-match.types";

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

export async function fetchPendingPostMatchExperience(
  signal?: AbortSignal,
): Promise<PostMatchExperience | null> {
  const response = await httpClient.get<PostMatchExperienceApi | null>("/post-match/pending", {
    signal,
  });
  if (!response.data) {
    return null;
  }
  return mapPostMatchExperience(response.data);
}

export async function markPostMatchExperienceSeen(experienceId: string): Promise<void> {
  await httpClient.post(`/post-match/${experienceId}/seen`);
}
