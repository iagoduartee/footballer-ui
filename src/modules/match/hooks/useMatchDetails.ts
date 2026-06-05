import { useMatchDetailsQuery } from "@/modules/match/queries/useMatchDetailsQuery";
import type { MatchDetails } from "@/modules/match/types/match-details.types";

type UseMatchDetailsResult = {
  data: MatchDetails | null;
  isLoading: boolean;
  isError: boolean;
  error: Error | null;
};

function toError(value: unknown): Error | null {
  if (value == null) {
    return null;
  }
  if (value instanceof Error) {
    return value;
  }
  return new Error("Erro ao carregar partida.");
}

export function useMatchDetails(matchId: string): UseMatchDetailsResult {
  const query = useMatchDetailsQuery(matchId);

  return {
    data: query.data ?? null,
    isLoading: query.isLoading,
    isError: query.isError,
    error: toError(query.error),
  };
}
