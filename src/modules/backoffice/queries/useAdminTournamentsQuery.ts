import { useQuery } from "@tanstack/react-query";
import { adminKeys } from "@/modules/backoffice/queries/admin.keys";
import { useAdminQueriesEnabled } from "@/modules/backoffice/queries/useAdminDashboardStatsQuery";
import { listAdminTournaments } from "@/modules/backoffice/services/admin.service";

type UseAdminTournamentsQueryParams = {
  page: number;
  limit: number;
  status?: string;
};

export function useAdminTournamentsQuery(params: UseAdminTournamentsQueryParams) {
  const enabled = useAdminQueriesEnabled();

  return useQuery({
    queryKey: adminKeys.tournaments(params),
    queryFn: () => listAdminTournaments(params),
    enabled,
  });
}
