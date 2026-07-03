import { useQuery } from "@tanstack/react-query";
import { adminKeys } from "@/modules/backoffice/queries/admin.keys";
import { useAdminQueriesEnabled } from "@/modules/backoffice/queries/useAdminDashboardStatsQuery";
import { getAdminUserDetail } from "@/modules/backoffice/services/admin.service";

export function useAdminUserDetailQuery(userId: string) {
  const enabled = useAdminQueriesEnabled();

  return useQuery({
    queryKey: adminKeys.userDetail(userId),
    queryFn: () => getAdminUserDetail(userId),
    enabled: enabled && Boolean(userId),
  });
}
