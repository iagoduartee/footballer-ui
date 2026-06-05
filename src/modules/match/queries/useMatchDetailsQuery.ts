import { useQuery } from "@tanstack/react-query";
import { useAuth } from "@/core/auth/AuthContext";
import { matchKeys } from "@/modules/match/queries/match.keys";
import { fetchMatchDetails } from "@/modules/match/services/match-details.service";

export function useMatchDetailsQuery(matchId: string) {
  const { isAuthenticated } = useAuth();
  const enabled = isAuthenticated && Boolean(matchId.trim());

  return useQuery({
    queryKey: matchKeys.detail(matchId),
    queryFn: () => fetchMatchDetails(matchId),
    enabled,
  });
}
