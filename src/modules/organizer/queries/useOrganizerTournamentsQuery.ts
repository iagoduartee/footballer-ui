import { useQuery } from "@tanstack/react-query";
import { organizerKeys } from "@/modules/organizer/queries/organizer.keys";
import { useOrganizerQueriesEnabled } from "@/modules/organizer/queries/useOrganizerQueriesEnabled";
import { getOrganizerTournamentsList } from "@/modules/organizer/services/organizer.service";

export function useOrganizerTournamentsQuery() {
  const enabled = useOrganizerQueriesEnabled();

  return useQuery({
    queryKey: organizerKeys.tournaments(),
    queryFn: getOrganizerTournamentsList,
    enabled,
  });
}
