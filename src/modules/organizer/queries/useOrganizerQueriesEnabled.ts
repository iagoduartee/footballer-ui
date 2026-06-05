import { useAuth } from "@/core/auth/AuthContext";

export function useOrganizerQueriesEnabled(): boolean {
  const { hasRole } = useAuth();
  return hasRole(["organization"]);
}
