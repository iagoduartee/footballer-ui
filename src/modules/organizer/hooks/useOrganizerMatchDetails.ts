import { useQueryClient } from "@tanstack/react-query";
import { useCallback } from "react";
import { organizerKeys } from "@/modules/organizer/queries/organizer.keys";
import { useFinalizeOrganizerMatchMutation } from "@/modules/organizer/queries/useFinalizeOrganizerMatchMutation";
import { useOrganizerMatchFinalizationContextQuery } from "@/modules/organizer/queries/useOrganizerMatchFinalizationContextQuery";
import {
  saveOrganizerMatchStatisticsDraft,
  updateOrganizerMatchResult,
} from "@/modules/organizer/services/organizer.service";
import type {
  OrganizerMatch,
  OrganizerMatchStatisticsDraft,
  OrganizerMatchFinalizationContext,
} from "@/modules/organizer/types/organizer.types";

type UseOrganizerMatchDetailsResult = {
  readonly isLoading: boolean;
  readonly isError: boolean;
  readonly error: string | null;
  readonly context: OrganizerMatchFinalizationContext | null;
  readonly match: OrganizerMatch | null;
  readonly rosterA: OrganizerMatchFinalizationContext["teamA"]["players"];
  readonly rosterB: OrganizerMatchFinalizationContext["teamB"]["players"];
  readonly saveDraft: (draft: OrganizerMatchStatisticsDraft) => void;
  readonly finalizeMatch: (draft: OrganizerMatchStatisticsDraft) => Promise<void>;
  readonly isFinalizing: boolean;
  readonly finalizeError: string | null;
};

export function useOrganizerMatchDetails(
  matchId: string,
): UseOrganizerMatchDetailsResult {
  const queryClient = useQueryClient();
  const query = useOrganizerMatchFinalizationContextQuery(matchId);
  const finalizeMutation = useFinalizeOrganizerMatchMutation();

  const saveDraft = useCallback(
    (draft: OrganizerMatchStatisticsDraft) => {
      saveOrganizerMatchStatisticsDraft(matchId, draft);
      updateOrganizerMatchResult(matchId, draft.scoreA, draft.scoreB);
      if (query.data?.match.tournamentId) {
        void queryClient.invalidateQueries({
          queryKey: organizerKeys.tournament(query.data.match.tournamentId),
        });
      }
      void queryClient.invalidateQueries({
        queryKey: organizerKeys.matchFinalizationContext(matchId),
      });
      void queryClient.invalidateQueries({ queryKey: organizerKeys.home() });
    },
    [matchId, query.data?.match.tournamentId, queryClient],
  );

  const finalizeMatch = useCallback(
    async (draft: OrganizerMatchStatisticsDraft) => {
      const tournamentId = query.data?.match.tournamentId;
      if (!tournamentId) {
        throw new Error("Torneio da partida nao encontrado.");
      }

      await finalizeMutation.mutateAsync({
        matchId,
        tournamentId,
        draft,
        rosterA: query.data?.teamA.players ?? [],
        rosterB: query.data?.teamB.players ?? [],
      });

      saveOrganizerMatchStatisticsDraft(matchId, { ...draft, finalized: true });
    },
    [
      finalizeMutation,
      matchId,
      query.data?.match.tournamentId,
      query.data?.teamA.players,
      query.data?.teamB.players,
    ],
  );

  const finalizeError =
    finalizeMutation.error instanceof Error
      ? finalizeMutation.error.message
      : finalizeMutation.error
        ? String(finalizeMutation.error)
        : null;

  return {
    isLoading: query.isLoading,
    isError: query.isError,
    error: query.error instanceof Error ? query.error.message : query.error ? String(query.error) : null,
    context: query.data ?? null,
    match: query.data?.match ?? null,
    rosterA: query.data?.teamA.players ?? [],
    rosterB: query.data?.teamB.players ?? [],
    saveDraft,
    finalizeMatch,
    isFinalizing: finalizeMutation.isPending,
    finalizeError,
  };
}
