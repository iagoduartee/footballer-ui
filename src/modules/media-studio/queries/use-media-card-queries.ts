import { useQuery } from "@tanstack/react-query";
import { mediaStudioKeys } from "@/modules/media-studio/queries/media-studio.keys";
import {
  fetchLastMatchMediaCard,
  fetchMediaCardTeams,
  fetchTeamPerformanceMediaCard,
} from "@/modules/media-studio/services/media-cards.service";

export function useLastMatchMediaCardQuery(enabled = true) {
  return useQuery({
    queryKey: mediaStudioKeys.lastMatch(),
    queryFn: ({ signal }) => fetchLastMatchMediaCard(signal),
    enabled,
    staleTime: 30_000,
  });
}

export function useMediaCardTeamsQuery(enabled = true) {
  return useQuery({
    queryKey: mediaStudioKeys.teams(),
    queryFn: ({ signal }) => fetchMediaCardTeams(signal),
    enabled,
    staleTime: 30_000,
  });
}

export function useTeamPerformanceMediaCardQuery(teamId: string | null, enabled = true) {
  return useQuery({
    queryKey: mediaStudioKeys.teamPerformance(teamId ?? "none"),
    queryFn: ({ signal }) => fetchTeamPerformanceMediaCard(teamId!, signal),
    enabled: enabled && teamId != null,
    staleTime: 30_000,
  });
}
