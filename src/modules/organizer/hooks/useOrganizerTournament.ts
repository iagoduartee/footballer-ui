import { useCallback } from "react";
import { useApproveOrganizerRegistrationMutation } from "@/modules/organizer/queries/useApproveOrganizerRegistrationMutation";
import { useCancelOrganizerMatchMutation } from "@/modules/organizer/queries/useCancelOrganizerMatchMutation";
import { useCancelOrganizerTournamentMutation } from "@/modules/organizer/queries/useCancelOrganizerTournamentMutation";
import { useFinishOrganizerTournamentMutation } from "@/modules/organizer/queries/useFinishOrganizerTournamentMutation";
import { useRejectOrganizerRegistrationMutation } from "@/modules/organizer/queries/useRejectOrganizerRegistrationMutation";
import { useOrganizerTournamentRegistrationsQuery } from "@/modules/organizer/queries/useOrganizerTournamentRegistrationsQuery";
import { useOrganizerTournamentQuery } from "@/modules/organizer/queries/useOrganizerTournamentQuery";
import { useScheduleOrganizerMatchMutation } from "@/modules/organizer/queries/useScheduleOrganizerMatchMutation";
import { useStartOrganizerTournamentMutation } from "@/modules/organizer/queries/useStartOrganizerTournamentMutation";
import { useUpdateOrganizerMatchScheduleMutation } from "@/modules/organizer/queries/useUpdateOrganizerMatchScheduleMutation";
import type {
  FinishOrganizerTournamentInput,
  ScheduleOrganizerMatchInput,
  UpdateOrganizerMatchScheduleInput,
} from "@/modules/organizer/types/organizer.types";

export function useOrganizerTournament(tournamentId: string) {
  const { data, isLoading, isError, error } = useOrganizerTournamentQuery(tournamentId);
  const registrationsQuery = useOrganizerTournamentRegistrationsQuery(tournamentId);
  const approveMutation = useApproveOrganizerRegistrationMutation(tournamentId);
  const rejectMutation = useRejectOrganizerRegistrationMutation(tournamentId);
  const scheduleMatchMutation = useScheduleOrganizerMatchMutation();
  const startMutation = useStartOrganizerTournamentMutation(tournamentId);
  const finishMutation = useFinishOrganizerTournamentMutation(tournamentId);
  const cancelMatchMutation = useCancelOrganizerMatchMutation();
  const cancelTournamentMutation = useCancelOrganizerTournamentMutation(tournamentId);
  const updateScheduleMutation = useUpdateOrganizerMatchScheduleMutation();

  const scheduleMatch = useCallback(
    (input: ScheduleOrganizerMatchInput) => scheduleMatchMutation.mutateAsync(input),
    [scheduleMatchMutation],
  );

  const startTournament = useCallback(
    () => startMutation.mutateAsync(),
    [startMutation],
  );

  const finishTournament = useCallback(
    (input: FinishOrganizerTournamentInput) => finishMutation.mutateAsync(input),
    [finishMutation],
  );

  const cancelMatch = useCallback(
    (matchId: string) =>
      cancelMatchMutation.mutateAsync({ matchId, tournamentId }),
    [cancelMatchMutation, tournamentId],
  );

  const cancelTournament = useCallback(
    () => cancelTournamentMutation.mutateAsync(),
    [cancelTournamentMutation],
  );

  const updateMatchSchedule = useCallback(
    (input: UpdateOrganizerMatchScheduleInput) => updateScheduleMutation.mutateAsync(input),
    [updateScheduleMutation],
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
    startTournament,
    isStartingTournament: startMutation.isPending,
    finishTournament,
    isFinishingTournament: finishMutation.isPending,
    cancelMatch,
    isCancellingMatch: cancelMatchMutation.isPending,
    cancellingMatchId: cancelMatchMutation.isPending ? cancelMatchMutation.variables?.matchId ?? null : null,
    cancelTournament,
    isCancelingTournament: cancelTournamentMutation.isPending,
    updateMatchSchedule,
    isUpdatingMatchSchedule: updateScheduleMutation.isPending,
    approveRegistration,
    rejectRegistration,
    processingRegistrationId:
      (approveMutation.isPending ? approveMutation.variables : null) ??
      (rejectMutation.isPending ? rejectMutation.variables : null) ??
      null,
  };
}
