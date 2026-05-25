import { createContext, useContext, useEffect, useMemo, type ReactNode } from "react";
import type { AuthUser, UserRole } from "@/core/auth/types";
import { setRequestContextGetter } from "@/core/api/request-context";

type AuthContextValue = {
  user: AuthUser | null;
  role: UserRole | null;
  profileId: string | null;
  isAuthenticated: boolean;
  hasRole: (roles: UserRole[]) => boolean;
};

const defaultUser: AuthUser = {
  userId: "0c14c48f-f430-4aa9-8d50-010a0c2c6e18",
  profileId: "2044f947-aaf1-4646-ae88-93829dbcc70e",
  name: "Pygor Dias",
  role: "player",
};

const defaultCoach: AuthUser = {
  userId: "18f9e46c-215b-4e0f-a535-9df178cff2c1",
  profileId: "7dbd576d-250f-4176-92c2-e61fd45dc4f8",
  name: "André Vilas-Boas",
  role: "coach",
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const user = defaultCoach;

  const value = useMemo<AuthContextValue>(() => {
    const role = user?.role ?? null;
    const profileId = user?.profileId ?? null;

    return {
      user,
      role,
      profileId,
      isAuthenticated: Boolean(user),
      hasRole: (roles) => (role ? roles.includes(role) : false),
    };
  }, [user]);

  useEffect(() => {
    setRequestContextGetter(() => ({
      role: value.role,
      profileId: value.profileId,
    }));
  }, [value.role, value.profileId]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }

  return context;
}
