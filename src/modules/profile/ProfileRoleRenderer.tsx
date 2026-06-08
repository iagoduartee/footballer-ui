import { useAuth } from "@/core/auth/AuthContext";
import type { UserRole } from "@/core/auth/types";
import { PlayerProfile } from "@/modules/profile/player/PlayerProfile";
import { CoachProfile } from "@/modules/profile/coach/CoachProfile";
import { TeamProfileComingSoon } from "@/modules/profile/team/TeamProfileComingSoon";
import { OrganizerProfile } from "@/modules/profile/organization/OrganizerProfile";

const profileByRole: Record<UserRole, React.ComponentType> = {
  player: PlayerProfile,
  coach: CoachProfile,
  team: TeamProfileComingSoon,
  organization: OrganizerProfile,
};

export function ProfileRoleRenderer() {
  const { role } = useAuth();
  const safeRole: UserRole = role ?? "player";
  const Component = profileByRole[safeRole];

  return <Component />;
}
