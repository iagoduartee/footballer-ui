import { httpClient } from "@/core/api/httpClient";

export type CreateCoachTeamApi = {
  readonly name: string;
  readonly city: string;
  readonly state: string;
  readonly about?: string;
};

export async function createCoachTeam(input: CreateCoachTeamApi): Promise<void> {
  await httpClient.post("/coaches/me/teams/create", input);
}
