import { useQuery, useQueryClient } from "@tanstack/react-query";
import { upsertOrganizerTournament } from "@/modules/organizer/queries/organizer-cache";
import { organizerKeys } from "@/modules/organizer/queries/organizer.keys";
import { useOrganizerQueriesEnabled } from "@/modules/organizer/queries/useOrganizerQueriesEnabled";
import { fetchOrganizerTournamentById } from "@/modules/organizer/services/organizer.service";

type UseOrganizerTournamentQueryOptions = {
  readonly enabled?: boolean;
};

export function useOrganizerTournamentQuery(
  tournamentId: string,
  options?: UseOrganizerTournamentQueryOptions,
) {
  const queryClient = useQueryClient();
  const enabled =
    useOrganizerQueriesEnabled() && Boolean(tournamentId) && (options?.enabled ?? true);

  return useQuery({
    queryKey: organizerKeys.tournament(tournamentId),
    queryFn: async () => {
      const fetched = await fetchOrganizerTournamentById(tournamentId);
      if (fetched) {
        upsertOrganizerTournament(queryClient, fetched.tournament);
      }

      return fetched;
    },
    enabled,
  });
}
