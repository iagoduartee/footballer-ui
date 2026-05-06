import { useAuth } from "@/core/auth/AuthContext";
import type { UserRole } from "@/core/auth/types";
import { PlayerDashboard } from "@/modules/dashboard/player/PlayerDashboard";
import { CoachDashboardComingSoon } from "@/modules/dashboard/coach/CoachDashboardComingSoon";
import { TeamDashboardComingSoon } from "@/modules/dashboard/team/TeamDashboardComingSoon";
import { OrganizationDashboardComingSoon } from "@/modules/dashboard/organization/OrganizationDashboardComingSoon";

const dashboardByRole: Record<UserRole, React.ComponentType> = {
  player: PlayerDashboard,
  coach: CoachDashboardComingSoon,
  team: TeamDashboardComingSoon,
  organization: OrganizationDashboardComingSoon,
};

export function DashboardRoleRenderer() {
  const { role } = useAuth();
  const safeRole: UserRole = role ?? "player";
  const Component = dashboardByRole[safeRole];

  return <Component />;
}
