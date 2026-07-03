import { useMutation, useQueryClient } from "@tanstack/react-query";
import { organizerKeys } from "@/modules/organizer/queries/organizer.keys";
import { tournamentHubKeys } from "@/modules/tournament-hub/queries/tournament-hub.keys";
import { finishOrganizerTournament } from "@/modules/organizer/services/organizer.service";
import type { FinishOrganizerTournamentInput } from "@/modules/organizer/types/organizer.types";

export function useFinishOrganizerTournamentMutation(tournamentId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: FinishOrganizerTournamentInput) =>
      finishOrganizerTournament(
        input.tournamentId,
        input.bestPlayerId,
        input.championTeamId,
      ),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: organizerKeys.tournament(tournamentId) });
      void queryClient.invalidateQueries({ queryKey: organizerKeys.home() });
      void queryClient.invalidateQueries({ queryKey: organizerKeys.tournaments() });
      void queryClient.invalidateQueries({ queryKey: tournamentHubKeys.detail(tournamentId) });
      void queryClient.invalidateQueries({ queryKey: tournamentHubKeys.awards(tournamentId) });
      void queryClient.invalidateQueries({ queryKey: tournamentHubKeys.feed(tournamentId) });
      void queryClient.invalidateQueries({ queryKey: tournamentHubKeys.standings(tournamentId) });
    },
  });
}
