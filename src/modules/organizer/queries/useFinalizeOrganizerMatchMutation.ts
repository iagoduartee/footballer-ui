import { useMutation, useQueryClient } from "@tanstack/react-query";
import { organizerKeys } from "@/modules/organizer/queries/organizer.keys";
import { tournamentHubKeys } from "@/modules/tournament-hub/queries/tournament-hub.keys";
import {
  finalizeOrganizerMatch,
  mapDraftToFinalizePayload,
} from "@/modules/organizer/services/organizer.service";
import type {
  OrganizerMatchStatisticsDraft,
  OrganizerRosterPlayer,
} from "@/modules/organizer/types/organizer.types";

type FinalizeOrganizerMatchVariables = {
  readonly matchId: string;
  readonly tournamentId: string;
  readonly draft: OrganizerMatchStatisticsDraft;
  readonly rosterA: readonly OrganizerRosterPlayer[];
  readonly rosterB: readonly OrganizerRosterPlayer[];
};

export function useFinalizeOrganizerMatchMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      matchId,
      draft,
      rosterA,
      rosterB,
    }: FinalizeOrganizerMatchVariables) => {
      const payload = mapDraftToFinalizePayload(draft, rosterA, rosterB);
      await finalizeOrganizerMatch(matchId, payload);
    },
    onSuccess: (_data, variables) => {
      void queryClient.invalidateQueries({
        queryKey: organizerKeys.matchFinalizationContext(variables.matchId),
      });
      void queryClient.invalidateQueries({
        queryKey: organizerKeys.tournament(variables.tournamentId),
      });
      void queryClient.invalidateQueries({ queryKey: organizerKeys.home() });
      void queryClient.invalidateQueries({
        queryKey: tournamentHubKeys.standings(variables.tournamentId),
      });
      void queryClient.invalidateQueries({
        queryKey: tournamentHubKeys.detail(variables.tournamentId),
      });
    },
  });
}
