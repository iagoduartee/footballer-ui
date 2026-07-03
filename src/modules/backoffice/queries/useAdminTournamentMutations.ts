import { useMutation, useQueryClient } from "@tanstack/react-query";
import { adminKeys } from "@/modules/backoffice/queries/admin.keys";
import {
  cancelAdminTournament,
  updateAdminTournament,
} from "@/modules/backoffice/services/admin.service";
import type { UpdateAdminTournamentInput } from "@/modules/backoffice/types/admin.types";

export function useUpdateAdminTournamentMutation(tournamentId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: UpdateAdminTournamentInput) =>
      updateAdminTournament(tournamentId, input),
    onSuccess: () => {
      void queryClient.invalidateQueries({
        queryKey: adminKeys.tournamentDetail(tournamentId),
      });
      void queryClient.invalidateQueries({ queryKey: adminKeys.all });
    },
  });
}

export function useCancelAdminTournamentMutation(tournamentId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => cancelAdminTournament(tournamentId),
    onSuccess: () => {
      void queryClient.invalidateQueries({
        queryKey: adminKeys.tournamentDetail(tournamentId),
      });
      void queryClient.invalidateQueries({ queryKey: adminKeys.all });
    },
  });
}
