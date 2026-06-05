import { useMutation, useQueryClient } from "@tanstack/react-query";
import { organizerKeys } from "@/modules/organizer/queries/organizer.keys";
import { rejectOrganizerRegistration } from "@/modules/organizer/services/organizer.service";

export function useRejectOrganizerRegistrationMutation(tournamentId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (registrationId: string) => rejectOrganizerRegistration(registrationId),
    onSuccess: () => {
      void queryClient.invalidateQueries({
        queryKey: organizerKeys.tournamentRegistrations(tournamentId),
      });
    },
  });
}
