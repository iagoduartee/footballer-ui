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
  userId: "d4157ccb-59ff-46b5-8387-7afb3f4e0ec1",
  profileId: "964bc7a2-9ba1-4522-95c2-31c3924d8c0d",
  name: "Iago Duarte",
  role: "player",
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const user = defaultUser;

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
