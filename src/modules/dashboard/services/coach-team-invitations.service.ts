import { httpClient } from "@/core/api/httpClient";
import type { Invite } from "@/modules/invitation/services/invitations.service";

export async function getCoachTeamInvitations() {
  const response = await httpClient.get<Invite[]>("/coaches/me/team-invitations");
  return response.data;
}

export type CreateCoachTeamInvitationBody = {
  playerProfileId: string;
  message: string;
};

/** Resposta mínima; estender quando o contrato da API estiver fixo. */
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
