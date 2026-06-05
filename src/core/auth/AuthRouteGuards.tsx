import type { ReactNode } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "@/core/auth/AuthContext";

type AuthRouteProps = {
  children: ReactNode;
};

export function RequireAuthenticated({ children }: AuthRouteProps) {
  const { isAuthenticated, requiresOnboarding } = useAuth();
  const location = useLocation();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  if (requiresOnboarding) {
    return <Navigate to="/onboarding" replace />;
  }

  return <>{children}</>;
}

export function RequireOnboarding({ children }: AuthRouteProps) {
  const { isAuthenticated, requiresOnboarding } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (!requiresOnboarding) {
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
}

export function PublicOnlyRoute({ children }: AuthRouteProps) {
  const { isAuthenticated, requiresOnboarding } = useAuth();

  if (isAuthenticated) {
    return <Navigate to={requiresOnboarding ? "/onboarding" : "/"} replace />;
  }

  return <>{children}</>;
}
