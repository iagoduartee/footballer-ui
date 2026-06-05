import { useQuery } from "@tanstack/react-query";
import { useAuth } from "@/core/auth/AuthContext";
import { coachKeys } from "@/modules/coach/queries/coach.keys";
import {
  getCoachTeamRegistrations,
  type CoachRegistration,
} from "@/modules/coach/services/coach-team-registrations.service";

export function useCoachRegistrationsQuery() {
  const { hasRole } = useAuth();

  return useQuery<readonly CoachRegistration[]>({
    queryKey: coachKeys.registrations(),
    queryFn: () => getCoachTeamRegistrations(),
    enabled: hasRole(["coach"]),
    staleTime: 30_000,
  });
}
