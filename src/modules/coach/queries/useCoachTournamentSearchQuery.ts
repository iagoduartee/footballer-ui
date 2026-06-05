import { useQuery } from "@tanstack/react-query";
import { useAuth } from "@/core/auth/AuthContext";
import { useDebouncedValue } from "@/modules/coach/hooks/useDebouncedValue";
import { coachKeys } from "@/modules/coach/queries/coach.keys";
import { getCoachTournamentSearch } from "@/modules/coach/services/coach-tournaments.service";
import type { ChampionshipStatus } from "@/modules/coach/types/championship.types";

type SearchFilters = {
  readonly name: string;
  readonly city: string;
  readonly state: string;
  readonly status: ChampionshipStatus | "all";
};

export function useCoachTournamentSearchQuery(filters: SearchFilters) {
  const { hasRole } = useAuth();
  const enabled = hasRole(["coach"]);

  const debouncedName = useDebouncedValue(filters.name, 400);
  const debouncedCity = useDebouncedValue(filters.city, 400);
  const debouncedState = useDebouncedValue(filters.state, 400);

  const normalizedName = debouncedName.trim();
  const normalizedCity = debouncedCity.trim();
  const normalizedState = debouncedState === "all" ? "" : debouncedState.trim().toUpperCase();

  const query = useQuery({
    queryKey: coachKeys.tournamentSearch(normalizedName, normalizedCity, normalizedState),
    queryFn: () =>
      getCoachTournamentSearch({
        name: normalizedName || undefined,
        city: normalizedCity || undefined,
        state: normalizedState || undefined,
      }),
    enabled,
    staleTime: 30_000,
  });

  const statusFiltered =
    filters.status === "all"
      ? query.data ?? []
      : (query.data ?? []).filter((championship) => championship.status === filters.status);

  return {
    ...query,
    data: statusFiltered,
  };
}
