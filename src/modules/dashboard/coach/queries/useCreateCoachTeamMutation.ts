import { useMutation } from "@tanstack/react-query";
import { mapCreateCoachTeamInputToApi } from "@/modules/dashboard/coach/services/coach-team.mappers";
import { createCoachTeam } from "@/modules/dashboard/coach/services/coach-team.service";
import type { CreateCoachTeamSetupInput } from "@/modules/dashboard/coach/types/coach-team-setup.types";

export function useCreateCoachTeamMutation() {
  return useMutation({
    mutationFn: async (input: CreateCoachTeamSetupInput) => {
      const payload = mapCreateCoachTeamInputToApi(input);
      await createCoachTeam(payload);
    },
  });
}
