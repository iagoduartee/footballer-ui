import { useCallback, useEffect, useState } from "react";
import { useAuth } from "@/core/auth/AuthContext";
import {
  coachMyTeamToTeamPageTeam,
  getCoachMyTeam,
} from "@/modules/team/services/coach-my-team.service";
import { getMyTeam } from "@/modules/team/services/myTeam.service";
import { myTeamToTeamPageTeam } from "@/modules/team/lib/my-team-to-team-page";
import type { TeamPageTeam } from "@/modules/team/types/team-page.types";

type UseTeamPageDataState = {
  data: TeamPageTeam | null;
  isLoading: boolean;
  error: string | null;
};

async function fetchTeamPageData(role: "player" | "coach"): Promise<TeamPageTeam> {
  return role === "player"
    ? myTeamToTeamPageTeam(await getMyTeam())
    : coachMyTeamToTeamPageTeam(await getCoachMyTeam());
}

export function useTeamPageData() {
  const { role } = useAuth();
  const [state, setState] = useState<UseTeamPageDataState>({
    data: null,
    isLoading: true,
    error: null,
  });

  const refetch = useCallback(async () => {
    if (role !== "player" && role !== "coach") {
      setState({
        data: null,
        isLoading: false,
        error: "Acesso ao time nao disponivel para este perfil.",
      });
      return;
    }

    setState((prev) => ({ ...prev, isLoading: true, error: null }));

    try {
      const data = await fetchTeamPageData(role);
      setState({ data, isLoading: false, error: null });
    } catch (error) {
      setState({
        data: null,
        isLoading: false,
        error: error instanceof Error ? error.message : "Nao foi possivel carregar o time.",
      });
    }
  }, [role]);

  useEffect(() => {
    void refetch();
  }, [refetch]);

  return { ...state, refetch };
}
