import type { AppRouteKey, UserRole } from "@/core/auth/types";

export const APP_ROUTE_PATHS: Record<AppRouteKey, string> = {
  dashboard: "/",
  team: "/team",
  profile: "/profile",
  playerPublicProfile: "/players",
  discover: "/discover",
  invitations: "/invitations",
  tournaments: "/tournaments",
  championships: "/championships",
  evaluations: "/evaluations",
  matches: "/matches",
};

export const ROUTE_ALLOWED_ROLES: Record<AppRouteKey, UserRole[]> = {
  dashboard: ["player", "coach", "organization"],
  team: ["player", "coach"],
  profile: ["player", "coach", "team", "organization"],
  playerPublicProfile: ["player", "coach", "organization"],
  discover: ["player", "coach", "organization"],
  invitations: ["player", "coach"],
  tournaments: ["organization"],
  championships: ["coach"],
  evaluations: ["coach"],
  matches: ["player", "coach", "organization"],
};
