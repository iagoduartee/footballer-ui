import { useQuery } from "@tanstack/react-query";
import { adminKeys } from "@/modules/backoffice/queries/admin.keys";
import { useAdminQueriesEnabled } from "@/modules/backoffice/queries/useAdminDashboardStatsQuery";
import { listAdminUsers } from "@/modules/backoffice/services/admin.service";

type UseAdminUsersQueryParams = {
  page: number;
  limit: number;
  q?: string;
};

export function useAdminUsersQuery(params: UseAdminUsersQueryParams) {
  const enabled = useAdminQueriesEnabled();

  return useQuery({
    queryKey: adminKeys.users(params),
    queryFn: () => listAdminUsers(params),
    enabled,
  });
}
