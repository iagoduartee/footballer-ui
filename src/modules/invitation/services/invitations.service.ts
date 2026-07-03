import { httpClient } from "@/core/api/httpClient";
import type { InviteStatus, Position } from "@/shared/types";

export type { InviteStatus } from "@/shared/types/team-invite-status";

export type Invite = {
  id: string;
  status: InviteStatus;
  createdAt: string;
  respondedAt: string | null;
  message: string | null;
  team: {
    id: string;
    name: string;
    primaryColor?: string | null;
    secondaryColor?: string | null;
    accentColor?: string | null;
    coach: {
      id: string;
      name: string;
    };
  };
  player: {
    id: string;
    position: Position;
    foot: string;
    height: number;
    user: {
      id: string;
      name: string;
      email: string;
      createdAt: string;
    };
  };
};

/** Corpo tipico do POST accept/decline (sem nested team/player). */
export type TeamInvitationMutationResponse = {
  id: string;
  teamId: string;
  playerId: string;
  status: InviteStatus;
  createdAt: string;
  respondedAt: string | null;
};

export function mergeInviteWithMutation(
  invite: Invite,
  mutation: TeamInvitationMutationResponse,
): Invite {
  return {
    ...invite,
    id: mutation.id,
    status: mutation.status,
    createdAt: mutation.createdAt,
    respondedAt: mutation.respondedAt,
  };
}

export async function getMyTeamInvitations() {
  const response = await httpClient.get<Invite[]>("/team-invitations/me");
  return response.data;
}

export async function acceptTeamInvitation(invitationId: string) {
  const response = await httpClient.post<TeamInvitationMutationResponse>(
    `/team-invitations/${invitationId}/accept`,
  );
  return response.data;
}

export async function declineTeamInvitation(invitationId: string) {
  const response = await httpClient.post<TeamInvitationMutationResponse>(
    `/team-invitations/${invitationId}/decline`,
  );
  return response.data;
}
