import { useQuery } from "@tanstack/react-query";
import { profileKeys } from "@/modules/profile/queries/profile.keys";
import { getCoachProfile } from "@/modules/profile/services/coach-profile.service";

export function useCoachProfileQuery() {
  return useQuery({
    queryKey: profileKeys.coachMe(),
    queryFn: ({ signal }) => getCoachProfile(signal),
    staleTime: 30_000,
  });
}
