import { useEffect, useState } from "react";
import {
  getPlayerDashboardHome,
  type PlayerDashboardHomeResponse,
} from "@/modules/dashboard/services/dashboard.service";

type UseDashboardHomeState = {
  data: PlayerDashboardHomeResponse | null;
  isLoading: boolean;
  error: string | null;
};

export function useDashboardHome() {
  const [state, setState] = useState<UseDashboardHomeState>({
    data: null,
    isLoading: true,
    error: null,
  });

  useEffect(() => {
    let mounted = true;

    (async () => {
      try {
        const data = await getPlayerDashboardHome();
        if (!mounted) return;
        setState({ data, isLoading: false, error: null });
      } catch (error) {
        if (!mounted) return;
        setState({
          data: null,
          isLoading: false,
          error: error instanceof Error ? error.message : "Nao foi possivel carregar o dashboard.",
        });
      }
    })();

    return () => {
      mounted = false;
    };
  }, []);

  return state;
}
