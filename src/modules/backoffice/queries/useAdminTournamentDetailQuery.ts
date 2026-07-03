import { useQuery } from "@tanstack/react-query";
import { adminKeys } from "@/modules/backoffice/queries/admin.keys";
import { useAdminQueriesEnabled } from "@/modules/backoffice/queries/useAdminDashboardStatsQuery";
import { getAdminTournamentDetail } from "@/modules/backoffice/services/admin.service";

export function useAdminTournamentDetailQuery(tournamentId: string) {
  const enabled = useAdminQueriesEnabled();

  return useQuery({
    queryKey: adminKeys.tournamentDetail(tournamentId),
    queryFn: () => getAdminTournamentDetail(tournamentId),
    enabled: enabled && Boolean(tournamentId),
  });
}
