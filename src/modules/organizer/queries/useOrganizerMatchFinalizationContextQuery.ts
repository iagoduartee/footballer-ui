import { useQuery } from "@tanstack/react-query";
import { organizerKeys } from "@/modules/organizer/queries/organizer.keys";
import { useOrganizerQueriesEnabled } from "@/modules/organizer/queries/useOrganizerQueriesEnabled";
import { fetchOrganizerMatchFinalizationContext } from "@/modules/organizer/services/organizer.service";

export function useOrganizerMatchFinalizationContextQuery(matchId: string) {
  const enabled = useOrganizerQueriesEnabled() && Boolean(matchId);

  return useQuery({
    queryKey: organizerKeys.matchFinalizationContext(matchId),
    queryFn: () => fetchOrganizerMatchFinalizationContext(matchId),
    enabled,
  });
}
