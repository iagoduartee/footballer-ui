import { useQuery } from "@tanstack/react-query";
import { organizerKeys } from "@/modules/organizer/queries/organizer.keys";
import { useOrganizerQueriesEnabled } from "@/modules/organizer/queries/useOrganizerQueriesEnabled";
import { fetchOrganizerTournamentRegistrations } from "@/modules/organizer/services/organizer.service";
import type { TeamRegistration } from "@/modules/organizer/types/organizer.types";

export function useOrganizerTournamentRegistrationsQuery(tournamentId: string) {
  const enabled = useOrganizerQueriesEnabled() && Boolean(tournamentId);

  return useQuery<readonly TeamRegistration[]>({
    queryKey: organizerKeys.tournamentRegistrations(tournamentId),
    queryFn: () => fetchOrganizerTournamentRegistrations(tournamentId),
    enabled,
    staleTime: 30_000,
  });
}
