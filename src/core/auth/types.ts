export type UserRole = "player" | "coach" | "team" | "organization";

export type AuthUser = {
  userId: string;
  profileId: string;
  name: string;
  role: UserRole;
};

export type AppRouteKey = "dashboard" | "team" | "profile" | "invitations";
