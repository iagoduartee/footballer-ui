import { httpClient } from "@/core/api/httpClient";

export type ProfileUser = {
  id: string;
  name: string;
  email: string;
  username: string | null;
  birthdate: string | null;
  createdAt: string;
};

export type ProfilePlayer = {
  id: string;
  position: string;
  foot: string;
  height: number;
  isAvailableForOffers: boolean;
  user: ProfileUser;
};

export type ProfileCoach = {
  id: string;
  name: string;
};

export type ProfileTeam = {
  id: string;
  name: string;
  coach: ProfileCoach;
};

export type PlayerProfileResponse = {
  player: ProfilePlayer;
  team: ProfileTeam | null;
};

export async function getPlayerProfile() {
  const response = await httpClient.get<PlayerProfileResponse>("/players/me/profile");
  return response.data;
}
