import { httpClient } from "@/core/api/httpClient";
import {
  mapMatchDetailsApi,
  type MatchDetailsApi,
} from "@/modules/match/services/match-details.mappers";
import type { MatchDetails } from "@/modules/match/types/match-details.types";

export async function fetchMatchDetails(matchId: string): Promise<MatchDetails> {
  if (!matchId.trim()) {
    throw new Error("Partida nao encontrada.");
  }

  const response = await httpClient.get<MatchDetailsApi>(`/matches/${matchId}/detail`);
  return mapMatchDetailsApi(response.data);
}
