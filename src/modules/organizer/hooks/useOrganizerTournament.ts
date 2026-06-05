import { useCallback } from "react";
import { useApproveOrganizerRegistrationMutation } from "@/modules/organizer/queries/useApproveOrganizerRegistrationMutation";
import { useRejectOrganizerRegistrationMutation } from "@/modules/organizer/queries/useRejectOrganizerRegistrationMutation";
import { useOrganizerTournamentRegistrationsQuery } from "@/modules/organizer/queries/useOrganizerTournamentRegistrationsQuery";
import { useOrganizerTournamentQuery } from "@/modules/organizer/queries/useOrganizerTournamentQuery";
import { useScheduleOrganizerMatchMutation } from "@/modules/organizer/queries/useScheduleOrganizerMatchMutation";
import { updateOrganizerMatchStatus } from "@/modules/organizer/services/organizer.service";
import type {
  MatchStatus,
  ScheduleOrganizerMatchInput,
} from "@/modules/organizer/types/organizer.types";
import { useQueryClient } from "@tanstack/react-query";
import { organizerKeys } from "@/modules/organizer/queries/organizer.keys";

export function useOrganizerTournament(tournamentId: string) {
  const queryClient = useQueryClient();
  const { data, isLoading, isError, error } = useOrganizerTournamentQuery(tournamentId);
  const registrationsQuery = useOrganizerTournamentRegistrationsQuery(tournamentId);
  const approveMutation = useApproveOrganizerRegistrationMutation(tournamentId);
  const rejectMutation = useRejectOrganizerRegistrationMutation(tournamentId);
  const scheduleMatchMutation = useScheduleOrganizerMatchMutation();

  const invalidateTournament = useCallback(() => {
    void queryClient.invalidateQueries({ queryKey: organizerKeys.tournament(tournamentId) });
    void queryClient.invalidateQueries({ queryKey: organizerKeys.home() });
  }, [queryClient, tournamentId]);

  const scheduleMatch = useCallback(
    (input: ScheduleOrganizerMatchInput) => scheduleMatchMutation.mutateAsync(input),
    [scheduleMatchMutation],
  );

  const updateMatchStatus = useCallback(
    (matchId: string, status: MatchStatus) => {
      const match = updateOrganizerMatchStatus(matchId, status);
      invalidateTournament();
      return match;
    },
    [invalidateTournament],
  );

  const approveRegistration = useCallback(
    async (registrationId: string) => {
      await approveMutation.mutateAsync(registrationId);
    },
    [approveMutation],
  );

  const rejectRegistration = useCallback(
    async (registrationId: string) => {
      await rejectMutation.mutateAsync(registrationId);
    },
    [rejectMutation],
  );

  return {
    data: data ?? null,
    isLoading,
    isError,
    error: error instanceof Error ? error.message : error ? String(error) : null,
    registrations: registrationsQuery.data ?? [],
    isLoadingRegistrations: registrationsQuery.isLoading,
    registrationsError:
      registrationsQuery.error instanceof Error
        ? registrationsQuery.error.message
        : registrationsQuery.error
          ? String(registrationsQuery.error)
          : null,
    scheduleMatch,
    isSchedulingMatch: scheduleMatchMutation.isPending,
    updateMatchStatus,
    approveRegistration,
    rejectRegistration,
    processingRegistrationId:
      (approveMutation.isPending ? approveMutation.variables : null) ??
      (rejectMutation.isPending ? rejectMutation.variables : null) ??
      null,
  };
}
