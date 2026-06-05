import { useMutation, useQueryClient } from "@tanstack/react-query";
import { coachKeys } from "@/modules/coach/queries/coach.keys";
import { registerCoachTeamInTournament } from "@/modules/coach/services/coach-team-registrations.service";

export function useRegisterCoachTeamMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (tournamentId: string) => registerCoachTeamInTournament(tournamentId),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: coachKeys.registrations() });
      void queryClient.invalidateQueries({ queryKey: coachKeys.all });
    },
  });
}
