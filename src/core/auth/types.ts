export type UserRole = "player" | "coach" | "team" | "organization" | "platform_admin";

export type BackendUserRole =
  | "PLAYER"
  | "COACH"
  | "TEAM"
  | "COMPETITION_ORGANIZER"
  | "PLATFORM_ADMIN";

export type AuthUser = {
  id: string;
  name: string;
  email: string;
  username: string | null;
  defaultRole: BackendUserRole | null;
  birthdate: string | null;
  createdAt: string | null;
  city?: string | null;
  state?: string | null;
  about?: string | null;
};

export type AuthCoachProfile = {
  id: string;
  licenseLevel: string | null;
  isAvailableForOffers: boolean;
};

export type AuthPlayerProfile = {
  id: string;
  position?: string;
  foot?: string;
  height?: number;
  isAvailableForOffers?: boolean;
};

export type AuthOrganizerProfile = {
  id: string;
};

export type AuthProfiles = {
  player: AuthPlayerProfile | null;
  coach: AuthCoachProfile | null;
  competitionOrganizer: AuthOrganizerProfile | null;
};

export const emptyAuthProfiles: AuthProfiles = {
  player: null,
  coach: null,
  competitionOrganizer: null,
};

export type AuthSession = {
  accessToken: string;
  user: AuthUser;
  profiles: AuthProfiles;
};

export type OnboardingProfileMerge =
  | { role: "PLAYER"; profile: AuthPlayerProfile }
  | { role: "COACH"; profile: AuthCoachProfile }
  | { role: "COMPETITION_ORGANIZER"; profile: AuthOrganizerProfile };

export const backendRoleByUserRole: Record<UserRole, BackendUserRole> = {
  player: "PLAYER",
  coach: "COACH",
  team: "TEAM",
  organization: "COMPETITION_ORGANIZER",
  platform_admin: "PLATFORM_ADMIN",
};

export const userRoleByBackendRole: Record<BackendUserRole, UserRole> = {
  PLAYER: "player",
  COACH: "coach",
  TEAM: "team",
  COMPETITION_ORGANIZER: "organization",
  PLATFORM_ADMIN: "platform_admin",
};

export function mapBackendRoleToUserRole(role: BackendUserRole | null): UserRole | null {
  return role ? userRoleByBackendRole[role] : null;
}

export type AppRouteKey =
  | "dashboard"
  | "team"
  | "teamPublicProfile"
  | "profile"
  | "playerPublicProfile"
  | "coachPublicProfile"
  | "discover"
  | "feed"
  | "invitations"
  | "tournaments"
  | "tournamentHub"
  | "championships"
  | "evaluations"
  | "matches"
  | "mediaStudio"
  | "backoffice"
  | "backofficeUsers"
  | "backofficeUserDetail"
  | "backofficeTournaments"
  | "backofficeTournamentDetail";
