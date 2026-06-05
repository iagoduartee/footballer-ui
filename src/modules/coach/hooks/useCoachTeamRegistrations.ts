import { useMemo } from "react";
import { useCoachRegistrationsQuery } from "@/modules/coach/queries/useCoachRegistrationsQuery";
import { useRegisterCoachTeamMutation } from "@/modules/coach/queries/useRegisterCoachTeamMutation";
import type { RegistrationStatus } from "@/modules/coach/types/championship.types";

type RegistrationsByTournamentId = Record<string, RegistrationStatus>;

export function useCoachTeamRegistrations() {
  const registrationsQuery = useCoachRegistrationsQuery();
  const registerMutation = useRegisterCoachTeamMutation();

  const registrationsByTournamentId = useMemo<RegistrationsByTournamentId>(() => {
    const mapped: RegistrationsByTournamentId = {};
    for (const registration of registrationsQuery.data ?? []) {
      mapped[registration.tournamentId] = registration.status;
    }
    return mapped;
  }, [registrationsQuery.data]);

  const myRegistrations = useMemo(
    () => (registrationsQuery.data ?? []).map((registration) => registration.championship),
    [registrationsQuery.data],
  );

  const register = async (tournamentId: string) => {
    await registerMutation.mutateAsync(tournamentId);
  };

  return {
    registrationsByTournamentId,
    myRegistrations,
    register,
    isLoadingRegistrations: registrationsQuery.isLoading,
    registrationsError: registrationsQuery.error,
    isRegistering: registerMutation.isPending,
    registerError: registerMutation.error,
  };
}
