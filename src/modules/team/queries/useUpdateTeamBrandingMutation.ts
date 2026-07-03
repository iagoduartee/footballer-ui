import { useMutation, useQueryClient } from "@tanstack/react-query";
import { teamKeys } from "@/modules/team/queries/team.keys";
import {
  updateTeamBranding,
  type UpdateTeamBrandingPayload,
} from "@/modules/team/services/team-branding.service";

export function useUpdateTeamBrandingMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: UpdateTeamBrandingPayload) => updateTeamBranding(payload),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: teamKeys.all });
    },
  });
}
