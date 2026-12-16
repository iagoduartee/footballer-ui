import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { setRequestContextGetter } from "@/core/api/request-context";
import { clearQueryCache } from "@/core/query";
import {
  emptyAuthProfiles,
  mapBackendRoleToUserRole,
  type AuthCoachProfile,
  type AuthOrganizerProfile,
  type AuthPlayerProfile,
  type AuthProfiles,
  type AuthSession,
  type AuthUser,
  type BackendUserRole,
  type OnboardingProfileMerge,
  type UserRole,
} from "@/core/auth/types";

type AuthContextValue = {
  user: AuthUser | null;
  accessToken: string | null;
  profiles: AuthProfiles | null;
  role: UserRole | null;
  isAuthenticated: boolean;
  requiresOnboarding: boolean;
  startSession: (session: AuthSession) => void;
  completeOnboardingRole: (
    defaultRole: BackendUserRole,
    createdProfile?: OnboardingProfileMerge,
  ) => void;
  logout: () => void;
  hasRole: (roles: UserRole[]) => boolean;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

const AUTH_SESSION_KEY = "footballer.auth.session";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isBackendUserRole(value: unknown): value is BackendUserRole {
  return (
    value === "PLAYER" ||
    value === "COACH" ||
    value === "TEAM" ||
    value === "COMPETITION_ORGANIZER" ||
    value === "PLATFORM_ADMIN"
  );
}

function isAuthUser(value: unknown): value is AuthUser {
  if (!isRecord(value)) {
    return false;
  }

  const { id, name, email, username, defaultRole, birthdate, createdAt } = value;

  return (
    typeof id === "string" &&
    typeof name === "string" &&
    typeof email === "string" &&
    (typeof username === "string" || username === null) &&
    (isBackendUserRole(defaultRole) || defaultRole === null) &&
    (typeof birthdate === "string" || birthdate === null) &&
    (typeof createdAt === "string" || createdAt === null)
  );
}

function isAuthCoachProfile(value: unknown): value is AuthCoachProfile {
  if (!isRecord(value)) {
    return false;
  }

  const { id, licenseLevel, isAvailableForOffers } = value;

  return (
    typeof id === "string" &&
    (typeof licenseLevel === "string" || licenseLevel === null) &&
    typeof isAvailableForOffers === "boolean"
  );
}

function isAuthPlayerProfile(value: unknown): value is AuthPlayerProfile {
  if (!isRecord(value)) {
    return false;
  }

  const { id, position, foot, height, isAvailableForOffers } = value;

  return (
    typeof id === "string" &&
    (typeof position === "string" || position === undefined) &&
    (typeof foot === "string" || foot === undefined) &&
    (typeof height === "number" || height === undefined) &&
    (typeof isAvailableForOffers === "boolean" || isAvailableForOffers === undefined)
  );
}

function isAuthOrganizerProfile(value: unknown): value is AuthOrganizerProfile {
  if (!isRecord(value)) {
    return false;
  }

  return typeof value.id === "string";
}

function isAuthProfiles(value: unknown): value is AuthProfiles {
  if (!isRecord(value)) {
    return false;
  }

  const { player, coach, competitionOrganizer } = value;

  return (
    (player === null || isAuthPlayerProfile(player)) &&
    (coach === null || isAuthCoachProfile(coach)) &&
    (competitionOrganizer === null || isAuthOrganizerProfile(competitionOrganizer))
  );
}

function normalizeAuthSession(value: unknown): AuthSession | null {
  if (!isRecord(value)) {
    return null;
  }

  if (typeof value.accessToken !== "string" || !isAuthUser(value.user)) {
    return null;
  }

  const profiles = isAuthProfiles(value.profiles) ? value.profiles : emptyAuthProfiles;

  return {
    accessToken: value.accessToken,
    user: value.user,
    profiles,
  };
}

function mergeOnboardingProfile(
  profiles: AuthProfiles,
  createdProfile: OnboardingProfileMerge,
): AuthProfiles {
  switch (createdProfile.role) {
    case "PLAYER":
      return { ...profiles, player: createdProfile.profile };
    case "COACH":
      return { ...profiles, coach: createdProfile.profile };
    case "COMPETITION_ORGANIZER":
      return { ...profiles, competitionOrganizer: createdProfile.profile };
  }
}

function readStoredSession(): AuthSession | null {
  if (typeof window === "undefined") {
    return null;
  }

  try {
    const rawSession = window.localStorage.getItem(AUTH_SESSION_KEY);
    if (!rawSession) {
      return null;
    }

    const session: unknown = JSON.parse(rawSession);
    return normalizeAuthSession(session);
  } catch {
    return null;
  }
}

function persistSession(session: AuthSession | null) {
  if (typeof window === "undefined") {
    return;
  }

  try {
    if (session) {
      window.localStorage.setItem(AUTH_SESSION_KEY, JSON.stringify(session));
      return;
    }

    window.localStorage.removeItem(AUTH_SESSION_KEY);
  } catch {
    // Storage can be unavailable in private browsing contexts.
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<AuthSession | null>(() => readStoredSession());

  const value = useMemo<AuthContextValue>(() => {
    const user = session?.user ?? null;
    const accessToken = session?.accessToken ?? null;
    const profiles = session?.profiles ?? null;
    const role = mapBackendRoleToUserRole(user?.defaultRole ?? null);

    const startSession = (nextSession: AuthSession) => {
      const normalizedSession = normalizeAuthSession(nextSession) ?? {
        ...nextSession,
        profiles: nextSession.profiles ?? emptyAuthProfiles,
      };
      setSession(normalizedSession);
      persistSession(normalizedSession);
    };

    const completeOnboardingRole = (
      defaultRole: BackendUserRole,
      createdProfile?: OnboardingProfileMerge,
    ) => {
      setSession((currentSession) => {
        if (!currentSession) {
          return currentSession;
        }

        const nextProfiles = createdProfile
          ? mergeOnboardingProfile(currentSession.profiles, createdProfile)
          : currentSession.profiles;

        const nextSession: AuthSession = {
          ...currentSession,
          user: {
            ...currentSession.user,
            defaultRole,
          },
          profiles: nextProfiles,
        };
        persistSession(nextSession);
        return nextSession;
      });
    };

    const logout = () => {
      clearQueryCache();
      setSession(null);
      persistSession(null);
    };

    return {
      user,
      accessToken,
      profiles,
      role,
      isAuthenticated: Boolean(user),
      requiresOnboarding: Boolean(user && user.defaultRole === null),
      startSession,
      completeOnboardingRole,
      logout,
      hasRole: (roles) => (role ? roles.includes(role) : false),
    };
  }, [session]);

  useEffect(() => {
    setRequestContextGetter(() => ({
      accessToken: value.accessToken,
    }));
  }, [value.accessToken]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }

  return context;
}
