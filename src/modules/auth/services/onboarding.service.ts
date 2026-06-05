import { httpClient } from "@/core/api/httpClient";

export type CreatedProfileResponse = {
  id?: string;
};

export type CreateCoachProfilePayload = {
  licenseLevel: string;
};

export type CreatePlayerProfilePayload = {
  position: string;
  foot: string;
  height: number;
  isAvailableForOffers: boolean;
};

export type CreateOrganizerProfilePayload = {
  name: string;
};

export async function createCoachProfile(
  payload: CreateCoachProfilePayload,
): Promise<CreatedProfileResponse> {
  const response = await httpClient.post<CreatedProfileResponse>("/coaches/profiles", payload);
  return response.data;
}

export async function createPlayerProfile(
  payload: CreatePlayerProfilePayload,
): Promise<CreatedProfileResponse> {
  const response = await httpClient.post<CreatedProfileResponse>("/players/profiles", payload);
  return response.data;
}

export async function createOrganizerProfile(
  payload: CreateOrganizerProfilePayload,
): Promise<CreatedProfileResponse> {
  const response = await httpClient.post<CreatedProfileResponse>(
    "/competition-organizers",
    payload,
  );
  return response.data;
}
