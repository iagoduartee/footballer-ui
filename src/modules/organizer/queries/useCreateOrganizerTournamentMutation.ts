import { useMutation, useQueryClient } from "@tanstack/react-query";
import { organizerKeys } from "@/modules/organizer/queries/organizer.keys";
import { createOrganizerTournament } from "@/modules/organizer/services/organizer.service";
import type { CreateTournamentInput, Tournament } from "@/modules/organizer/types/organizer.types";

export function useCreateOrganizerTournamentMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: CreateTournamentInput) => createOrganizerTournament(input),
    onSuccess: (tournament: Tournament) => {
      queryClient.setQueryData<readonly Tournament[]>(organizerKeys.tournaments(), (current) => [
        tournament,
        ...(current ?? []),
      ]);
      void queryClient.invalidateQueries({ queryKey: organizerKeys.home() });
    },
  });
}
