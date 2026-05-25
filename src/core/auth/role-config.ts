import type { AppRouteKey, UserRole } from "@/core/auth/types";

export const APP_ROUTE_PATHS: Record<AppRouteKey, string> = {
  dashboard: "/",
  team: "/team",
  profile: "/profile",
  invitations: "/invitations",
};

export const ROUTE_ALLOWED_ROLES: Record<AppRouteKey, UserRole[]> = {
  dashboard: ["player", "coach"],
  team: ["player", "coach"],
  profile: ["player", "coach", "team", "organization"],
  invitations: ["player", "coach"],
};
