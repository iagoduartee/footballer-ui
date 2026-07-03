import { useMutation, useQueryClient } from "@tanstack/react-query";
import { organizerKeys } from "@/modules/organizer/queries/organizer.keys";
import { tournamentHubKeys } from "@/modules/tournament-hub/queries/tournament-hub.keys";
import { updateOrganizerMatchSchedule } from "@/modules/organizer/services/organizer.service";
import type { UpdateOrganizerMatchScheduleInput } from "@/modules/organizer/types/organizer.types";

export function useUpdateOrganizerMatchScheduleMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: UpdateOrganizerMatchScheduleInput) =>
      updateOrganizerMatchSchedule(input),
    onSuccess: (_data, variables) => {
      void queryClient.invalidateQueries({
        queryKey: organizerKeys.tournament(variables.tournamentId),
      });
      void queryClient.invalidateQueries({ queryKey: organizerKeys.home() });
      void queryClient.invalidateQueries({
        queryKey: tournamentHubKeys.detail(variables.tournamentId),
      });
    },
  });
}
