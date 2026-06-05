import type { CreateCoachTeamApi } from "@/modules/dashboard/coach/services/coach-team.service";
import type { CreateCoachTeamSetupInput } from "@/modules/dashboard/coach/types/coach-team-setup.types";

export function mapCreateCoachTeamInputToApi(
  input: CreateCoachTeamSetupInput,
): CreateCoachTeamApi {
  const about = input.description?.trim();
  return {
    name: input.name.trim(),
    city: input.city.trim(),
    state: input.state.trim().toUpperCase().slice(0, 2),
    ...(about ? { about } : {}),
  };
}
