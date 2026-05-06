import { useEffect, useState } from "react";
import { getMyTeam, type MyTeamResponse } from "@/modules/team/services/myTeam.service";

type UseMyTeamDataState = {
  data: MyTeamResponse | null;
  isLoading: boolean;
  error: string | null;
};

export function useMyTeamData() {
  const [state, setState] = useState<UseMyTeamDataState>({
    data: null,
    isLoading: true,
    error: null,
  });

  useEffect(() => {
    let mounted = true;

    (async () => {
      try {
        const data = await getMyTeam();
        if (!mounted) return;
        setState({ data, isLoading: false, error: null });
      } catch (error) {
        if (!mounted) return;
        setState({
          data: null,
          isLoading: false,
          error: error instanceof Error ? error.message : "Nao foi possivel carregar o time.",
        });
      }
    })();

    return () => {
      mounted = false;
    };
  }, []);

  return state;
}
