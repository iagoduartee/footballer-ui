import { httpClient } from "@/core/api/httpClient";
import type { Invite } from "@/modules/invitation/services/invitations.service";

export type {
  CreateCoachTeamInvitationBody,
  CreateCoachTeamInvitationResponse,
} from "@/modules/team/services/coach-team-invitation.service";
export { createCoachTeamInvitation } from "@/modules/team/services/coach-team-invitation.service";

export async function getCoachTeamInvitations() {
  const response = await httpClient.get<Invite[]>("/coaches/me/team-invitations");
  return response.data;
}
