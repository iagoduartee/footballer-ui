import { useAuth } from "@/core/auth/AuthContext";
import type { UserRole } from "@/core/auth/types";
import { PlayerDashboard } from "@/modules/dashboard/player/PlayerDashboard";
import { CoachDashboard } from "@/modules/dashboard/coach/CoachDashboard";
import { TeamDashboardComingSoon } from "@/modules/dashboard/team/TeamDashboardComingSoon";
import { OrganizerDashboard } from "@/modules/dashboard/organization/OrganizerDashboard";

const dashboardByRole: Record<UserRole, React.ComponentType> = {
  player: PlayerDashboard,
  coach: CoachDashboard,
  team: TeamDashboardComingSoon,
  organization: OrganizerDashboard,
};

export function DashboardRoleRenderer() {
  const { role } = useAuth();
  const safeRole: UserRole = role ?? "player";
  const Component = dashboardByRole[safeRole];

  return <Component />;
}
