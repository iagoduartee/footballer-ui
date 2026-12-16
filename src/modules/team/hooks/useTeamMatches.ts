import { useCallback, useEffect, useState } from "react";
import { getTeamMatches, type TeamMatches } from "@/modules/team/services/team-matches.service";

type UseTeamMatchesState = {
  data: TeamMatches | null;
  isLoading: boolean;
  error: string | null;
};

export function useTeamMatches(teamId: string) {
  const [state, setState] = useState<UseTeamMatchesState>({
    data: null,
    isLoading: true,
    error: null,
  });

  const refetch = useCallback(async () => {
    setState((prev) => ({ ...prev, isLoading: true, error: null }));
    try {
      const data = await getTeamMatches(teamId);
      setState({ data, isLoading: false, error: null });
    } catch (error) {
      setState({
        data: null,
        isLoading: false,
        error: error instanceof Error ? error.message : "Não foi possível carregar as partidas.",
      });
    }
  }, [teamId]);

  useEffect(() => {
    void refetch();
  }, [refetch]);

  return state;
}
