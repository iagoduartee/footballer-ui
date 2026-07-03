import type { ReactNode } from "react";
import { Navigate } from "react-router-dom";
import { isBackofficeEnabled } from "@/core/config/backoffice.config";

type RequireBackofficeEnabledProps = {
  children: ReactNode;
};

export function RequireBackofficeEnabled({ children }: RequireBackofficeEnabledProps) {
  if (!isBackofficeEnabled()) {
    return <Navigate to="/404" replace />;
  }

  return <>{children}</>;
}
