import { httpClient } from "@/core/api/httpClient";
import type { Position } from "@/shared/types";

export type PlayerProfileSearchUser = {
  id: string;
  name: string;
  email: string;
  username: string | null;
  birthdate: string;
  createdAt: string;
};

export type PlayerProfileSearchPlayer = {
  id: string;
  position: Position | string;
  foot: string;
  height: number;
  isAvailableForOffers: boolean;
  user: PlayerProfileSearchUser;
};

export type PlayerProfileSearchTeamCoach = {
  id: string;
  name: string;
};

export type PlayerProfileSearchTeam = {
  id: string;
  name: string;
  coach: PlayerProfileSearchTeamCoach;
};

export type PlayerProfileSearchApiItem = {
  player: PlayerProfileSearchPlayer;
  team: PlayerProfileSearchTeam | null;
};

export async function searchPlayerProfiles(
  q: string,
  signal?: AbortSignal,
): Promise<PlayerProfileSearchApiItem[]> {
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
