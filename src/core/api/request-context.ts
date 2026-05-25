import type { UserRole } from "@/core/auth/types";

type RequestAuthContext = {
  role: UserRole | null;
  profileId: string | null;
};

type AuthContextGetter = () => RequestAuthContext;

let getAuthContext: AuthContextGetter = () => ({
  role: null,
  profileId: null,
});

export function setRequestContextGetter(getter: AuthContextGetter) {
  getAuthContext = getter;
}

function buildRoleHeaders(role: UserRole | null, profileId: string | null) {
  if (!role || !profileId) {
    return {};
  }

  if (role === "player") {
    return { "x-player-profile-id": profileId };
  }

  if (role === "coach") {
    return { "x-coach-profile-id": profileId };
  }

  // Future-proof extension point for role-specific profile headers.
  return {};
}

export function getRequestContextHeaders() {
  const { role, profileId } = getAuthContext();
  return buildRoleHeaders(role, profileId);
}
