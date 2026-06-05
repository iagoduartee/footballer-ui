import type { ReactNode } from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "@/core/auth/AuthContext";
import type { UserRole } from "@/core/auth/types";

type RequireRoleProps = {
  allowedRoles: UserRole[];
  children: ReactNode;
};

export function RequireRole({ allowedRoles, children }: RequireRoleProps) {
  const { isAuthenticated, requiresOnboarding, hasRole } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (requiresOnboarding) {
    return <Navigate to="/onboarding" replace />;
  }

  if (!hasRole(allowedRoles)) {
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
}
