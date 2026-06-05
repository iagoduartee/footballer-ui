import { useQuery } from "@tanstack/react-query";
import { profileKeys } from "@/modules/profile/queries/profile.keys";
import { getPlayerProfile } from "@/modules/profile/services/profile.service";

export function usePlayerProfileQuery() {
  return useQuery({
    queryKey: profileKeys.me(),
    queryFn: ({ signal }) => getPlayerProfile(signal),
    staleTime: 30_000,
  });
}
