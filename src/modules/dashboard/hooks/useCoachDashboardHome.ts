import { useCallback, useEffect, useRef, useState } from "react";
import {
  getCoachDashboardHome,
  type CoachDashboardHomeResponse,
} from "@/modules/dashboard/services/dashboard.service";

type UseCoachDashboardHomeState = {
  data: CoachDashboardHomeResponse | null;
  isLoading: boolean;
  error: string | null;
};

export function useCoachDashboardHome() {
  const mountedRef = useRef(true);
  const [state, setState] = useState<UseCoachDashboardHomeState>({
    data: null,
    isLoading: true,
    error: null,
  });

  const fetchHome = useCallback(async () => {
    return getCoachDashboardHome();
  }, []);

  useEffect(() => {
    mountedRef.current = true;

    (async () => {
      try {
        const data = await fetchHome();
        if (!mountedRef.current) return;
        setState({ data, isLoading: false, error: null });
      } catch (error) {
        if (!mountedRef.current) return;
        setState({
          data: null,
          isLoading: false,
          error: error instanceof Error ? error.message : "Nao foi possivel carregar o dashboard.",
        });
      }
    })();

    return () => {
      mountedRef.current = false;
    };
  }, [fetchHome]);

  const refetch = useCallback(async () => {
    const data = await fetchHome();
    if (!mountedRef.current) return;
    setState((prev) => ({ ...prev, data, error: null }));
  }, [fetchHome]);

  return { ...state, refetch };
}
