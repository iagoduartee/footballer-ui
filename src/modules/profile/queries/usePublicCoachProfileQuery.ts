import { useQuery } from "@tanstack/react-query";
import { profileKeys } from "@/modules/profile/queries/profile.keys";
import { getPublicCoachProfile } from "@/modules/profile/services/coach-profile.service";

export function usePublicCoachProfileQuery(coachId: string | undefined) {
  const trimmed = coachId?.trim() ?? "";

  return useQuery({
    queryKey: profileKeys.publicCoach(trimmed),
    queryFn: ({ signal }) => getPublicCoachProfile(trimmed, signal),
    enabled: trimmed.length > 0,
    staleTime: 30_000,
  });
}
