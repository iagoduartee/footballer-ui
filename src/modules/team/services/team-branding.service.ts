import { httpClient } from "@/core/api/httpClient";
import type { CoachMyTeamResponse } from "@/modules/team/services/coach-my-team.service";
import type { TeamBrandingColors } from "@/modules/team/lib/team-branding";

export type UpdateTeamBrandingPayload = TeamBrandingColors;

export async function updateTeamBranding(payload: UpdateTeamBrandingPayload) {
  const response = await httpClient.patch<CoachMyTeamResponse>(
    "/coaches/me/team/branding",
    payload,
  );
  return response.data;
}
