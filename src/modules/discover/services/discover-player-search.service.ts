import { httpClient } from "@/core/api/httpClient";
import type { PlayerProfileSearchApiItem } from "@/modules/discover/types/discover-player-search.api.types";

export type {
  PlayerProfileSearchApiItem,
  PlayerProfileSearchPlayerApi,
  PlayerProfileSearchTeamApi,
  PlayerProfileSearchUserApi,
} from "@/modules/discover/types/discover-player-search.api.types";

export async function searchPlayerProfiles(
  q: string,
  signal?: AbortSignal,
): Promise<readonly PlayerProfileSearchApiItem[]> {
  const response = await httpClient.get<unknown>("/players/profiles/search", {
    params: { q },
    signal,
  });
  const data = response.data;
  if (!Array.isArray(data)) return [];
  return (data as PlayerProfileSearchApiItem[]).map((item) => ({
    ...item,
    team: item.team ?? null,
  }));
}
