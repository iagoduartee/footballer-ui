import { useEffect, useState } from "react";
import {
  getPlayerProfile,
  type PlayerProfileResponse,
} from "@/modules/profile/services/profile.service";

type UseProfileState = {
  data: PlayerProfileResponse | null;
  isLoading: boolean;
  error: string | null;
};

export function useProfile() {
  const [state, setState] = useState<UseProfileState>({
    data: null,
    isLoading: true,
    error: null,
  });

  useEffect(() => {
    let mounted = true;

    (async () => {
      try {
        const data = await getPlayerProfile();
        if (!mounted) return;
        setState({ data, isLoading: false, error: null });
      } catch (error) {
        if (!mounted) return;
        setState({
          data: null,
          isLoading: false,
          error: error instanceof Error ? error.message : "Nao foi possivel carregar o perfil.",
        });
      }
    })();

    return () => {
      mounted = false;
    };
  }, []);

  return state;
}
