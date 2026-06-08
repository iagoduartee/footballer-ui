import type { AppRouteKey, UserRole } from "@/core/auth/types";

export const APP_ROUTE_PATHS: Record<AppRouteKey, string> = {
  dashboard: "/",
  team: "/team",
  teamPublicProfile: "/teams",
  profile: "/profile",
  playerPublicProfile: "/players",
  coachPublicProfile: "/coaches",
  discover: "/discover",
  feed: "/feed",
  invitations: "/invitations",
  tournaments: "/tournaments",
  tournamentHub: "/tournaments/:tournamentId/hub",
  championships: "/championships",
  evaluations: "/evaluations",
  matches: "/matches",
};

export const ROUTE_ALLOWED_ROLES: Record<AppRouteKey, UserRole[]> = {
  dashboard: ["player", "coach", "organization"],
  team: ["player", "coach"],
  teamPublicProfile: ["player", "coach", "organization"],
  profile: ["player", "coach", "team", "organization"],
  playerPublicProfile: ["player", "coach", "organization"],
  coachPublicProfile: ["player", "coach", "organization"],
  discover: ["player", "coach", "organization"],
  feed: ["player", "coach", "organization"],
  invitations: ["player", "coach"],
  tournaments: ["organization"],
  tournamentHub: ["player", "coach", "organization"],
  championships: ["coach"],
  evaluations: ["coach"],
  matches: ["player", "coach", "organization"],
};
