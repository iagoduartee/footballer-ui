import { APP_ROUTE_PATHS } from "@/core/auth/role-config";

export const entityPaths = {
  player: (id: string) => `${APP_ROUTE_PATHS.playerPublicProfile}/${id}`,
  coach: (id: string) => `${APP_ROUTE_PATHS.coachPublicProfile}/${id}`,
  team: (id: string) => `${APP_ROUTE_PATHS.teamPublicProfile}/${id}`,
  tournament: (id: string) => `/tournaments/${id}/hub`,
  match: (id: string) => `${APP_ROUTE_PATHS.matches}/${id}`,
} as const;
