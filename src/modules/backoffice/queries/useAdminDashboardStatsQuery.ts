import { useQuery } from "@tanstack/react-query";
import { useAuth } from "@/core/auth/AuthContext";
import { isBackofficeEnabled } from "@/core/config/backoffice.config";
import { adminKeys } from "@/modules/backoffice/queries/admin.keys";
import { getAdminDashboardStats } from "@/modules/backoffice/services/admin.service";

export function useAdminQueriesEnabled(): boolean {
  const { hasRole } = useAuth();
  return isBackofficeEnabled() && hasRole(["platform_admin"]);
}

export function useAdminDashboardStatsQuery() {
  const enabled = useAdminQueriesEnabled();

  return useQuery({
    queryKey: adminKeys.dashboardStats(),
    queryFn: getAdminDashboardStats,
    enabled,
  });
}
