import { useMutation, useQueryClient } from "@tanstack/react-query";
import { organizerKeys } from "@/modules/organizer/queries/organizer.keys";
import { approveOrganizerRegistration } from "@/modules/organizer/services/organizer.service";

export function useApproveOrganizerRegistrationMutation(tournamentId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (registrationId: string) => approveOrganizerRegistration(registrationId),
    onSuccess: () => {
      void queryClient.invalidateQueries({
        queryKey: organizerKeys.tournamentRegistrations(tournamentId),
      });
      void queryClient.invalidateQueries({
        queryKey: organizerKeys.tournament(tournamentId),
      });
    },
  });
}
