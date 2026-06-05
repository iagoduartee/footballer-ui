import { useCallback } from "react";
import { useCreateOrganizerTournamentMutation } from "@/modules/organizer/queries/useCreateOrganizerTournamentMutation";
import { useOrganizerTournamentsQuery } from "@/modules/organizer/queries/useOrganizerTournamentsQuery";
import type { CreateTournamentInput, Tournament } from "@/modules/organizer/types/organizer.types";

export function useOrganizerTournaments() {
  const { data: tournaments = [], isLoading, error } = useOrganizerTournamentsQuery();
  const createMutation = useCreateOrganizerTournamentMutation();

  const createTournament = useCallback(
    async (input: CreateTournamentInput): Promise<Tournament> => {
      return createMutation.mutateAsync(input);
    },
    [createMutation],
  );

  return {
    tournaments,
    isLoading,
    error: error instanceof Error ? error.message : error ? String(error) : null,
    createTournament,
    isCreatingTournament: createMutation.isPending,
    createError:
      createMutation.error instanceof Error
        ? createMutation.error.message
        : createMutation.error
          ? String(createMutation.error)
          : null,
  };
}
