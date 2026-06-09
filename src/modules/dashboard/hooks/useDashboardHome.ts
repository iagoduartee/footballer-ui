import { useCallback, useEffect, useState } from "react";
import {
  getPlayerDashboardHome,
  type PlayerDashboardHome,
} from "@/modules/dashboard/services/dashboard.service";

type UseDashboardHomeState = {
  data: PlayerDashboardHome | null;
  isLoading: boolean;
  error: string | null;
};

export function useDashboardHome() {
  const [state, setState] = useState<UseDashboardHomeState>({
    data: null,
    isLoading: true,
    error: null,
  });

  const refetch = useCallback(async () => {
    try {
      const data = await getPlayerDashboardHome();
      setState({ data, isLoading: false, error: null });
    } catch (error) {
      setState({
        data: null,
        isLoading: false,
        error: error instanceof Error ? error.message : "Não foi possível carregar o dashboard.",
      });
    }
  }, []);

  useEffect(() => {
    void refetch();
  }, [refetch]);

  return { ...state, refetch };
}
