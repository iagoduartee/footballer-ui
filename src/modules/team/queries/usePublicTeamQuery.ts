import { useQuery } from "@tanstack/react-query";
import { getPublicTeam } from "@/modules/team/services/public-team.service";
import { teamKeys } from "@/modules/team/queries/team.keys";

export function usePublicTeamQuery(teamId: string | undefined) {
  const trimmed = teamId?.trim() ?? "";

  return useQuery({
    queryKey: teamKeys.public(trimmed),
    queryFn: ({ signal }) => getPublicTeam(trimmed, signal),
    enabled: trimmed.length > 0,
    staleTime: 30_000,
  });
}
