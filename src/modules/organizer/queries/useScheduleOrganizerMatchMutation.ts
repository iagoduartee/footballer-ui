import { useMutation, useQueryClient } from "@tanstack/react-query";
import { organizerKeys } from "@/modules/organizer/queries/organizer.keys";
import { scheduleOrganizerMatch } from "@/modules/organizer/services/organizer.service";
import type {
  OrganizerTournamentData,
  ScheduleOrganizerMatchInput,
} from "@/modules/organizer/types/organizer.types";

export function useScheduleOrganizerMatchMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: ScheduleOrganizerMatchInput) => scheduleOrganizerMatch(input),
    onSuccess: (match, variables) => {
      queryClient.setQueryData<OrganizerTournamentData | null>(
        organizerKeys.tournament(variables.tournamentId),
        (current) => {
          if (!current) {
            return current;
          }

          return {
            ...current,
            matches: [match, ...current.matches],
          };
        },
      );
      void queryClient.invalidateQueries({ queryKey: organizerKeys.home() });
    },
  });
}
