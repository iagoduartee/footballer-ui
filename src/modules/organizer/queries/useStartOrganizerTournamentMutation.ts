import { useMutation, useQueryClient } from "@tanstack/react-query";
import { organizerKeys } from "@/modules/organizer/queries/organizer.keys";
import { startOrganizerTournament } from "@/modules/organizer/services/organizer.service";

export function useStartOrganizerTournamentMutation(tournamentId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => startOrganizerTournament(tournamentId),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: organizerKeys.tournament(tournamentId) });
      void queryClient.invalidateQueries({ queryKey: organizerKeys.home() });
      void queryClient.invalidateQueries({ queryKey: organizerKeys.tournaments() });
    },
  });
}
