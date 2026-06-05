import { useQuery } from "@tanstack/react-query";
import { profileKeys } from "@/modules/profile/queries/profile.keys";
import { getPublicPlayerProfile } from "@/modules/profile/services/profile.service";

export function usePublicPlayerProfileQuery(playerId: string | undefined) {
  const normalizedPlayerId = playerId?.trim() ?? "";

  return useQuery({
    queryKey: profileKeys.publicPlayer(normalizedPlayerId),
    queryFn: ({ signal }) => getPublicPlayerProfile(normalizedPlayerId, signal),
    enabled: normalizedPlayerId.length > 0,
    staleTime: 30_000,
  });
}
