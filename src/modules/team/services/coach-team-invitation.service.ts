import { httpClient } from "@/core/api/httpClient";

export type CreateCoachTeamInvitationBody = {
  playerProfileId: string;
  message?: string;
};

export type CreateCoachTeamInvitationResponse = {
  id: string;
};

export async function createCoachTeamInvitation(body: CreateCoachTeamInvitationBody) {
  const response = await httpClient.post<CreateCoachTeamInvitationResponse>(
    "/coaches/me/team-invitations",
    body,
  );
  return response.data;
}
