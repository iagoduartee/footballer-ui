import { useMutation, useQueryClient } from "@tanstack/react-query";
import { organizerKeys } from "@/modules/organizer/queries/organizer.keys";
import { cancelOrganizerTournament } from "@/modules/organizer/services/organizer.service";

export function useCancelOrganizerTournamentMutation(tournamentId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => cancelOrganizerTournament(tournamentId),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: organizerKeys.tournament(tournamentId) });
      void queryClient.invalidateQueries({ queryKey: organizerKeys.home() });
      void queryClient.invalidateQueries({ queryKey: organizerKeys.tournaments() });
    },
  });
}
