import { useQuery } from "@tanstack/react-query";
import { getMyTeamInvitations } from "@/modules/invitation/services/invitations.service";
import { invitationKeys } from "@/modules/invitation/queries/invitation.keys";

export function usePendingInvitationCountQuery(enabled: boolean) {
  return useQuery({
    queryKey: invitationKeys.pendingCount(),
    queryFn: async ({ signal }) => {
      const invites = await getMyTeamInvitations();
      if (signal.aborted) return 0;
      return invites.filter((invite) => invite.status === "PENDING").length;
    },
    enabled,
    staleTime: 30_000,
    retry: false,
  });
}
