import { useQuery } from "@tanstack/react-query";
import { useEffect } from "react";
import { queryClient } from "@/core/query";
import { seedOrganizerTournamentsFromHome } from "@/modules/organizer/queries/organizer-cache";
import { organizerKeys } from "@/modules/organizer/queries/organizer.keys";
import { useOrganizerQueriesEnabled } from "@/modules/organizer/queries/useOrganizerQueriesEnabled";
import { getOrganizerHome } from "@/modules/organizer/services/organizer.service";

export function useOrganizerHomeQuery() {
  const enabled = useOrganizerQueriesEnabled();

  const query = useQuery({
    queryKey: organizerKeys.home(),
    queryFn: getOrganizerHome,
    enabled,
  });

  useEffect(() => {
    if (query.data?.tournaments) {
      seedOrganizerTournamentsFromHome(
        queryClient,
        query.data.tournaments,
        query.data.activeTournament,
      );
    }
  }, [query.data?.tournaments, query.data?.activeTournament]);

  return query;
}
