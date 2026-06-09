import { useMutation, useQueryClient } from "@tanstack/react-query";
import { organizerKeys } from "@/modules/organizer/queries/organizer.keys";
import { cancelOrganizerMatch } from "@/modules/organizer/services/organizer.service";

type CancelOrganizerMatchVariables = {
  readonly matchId: string;
  readonly tournamentId: string;
};

export function useCancelOrganizerMatchMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ matchId }: CancelOrganizerMatchVariables) => cancelOrganizerMatch(matchId),
    onSuccess: (_data, variables) => {
      void queryClient.invalidateQueries({
        queryKey: organizerKeys.tournament(variables.tournamentId),
      });
      void queryClient.invalidateQueries({ queryKey: organizerKeys.home() });
    },
  });
}
