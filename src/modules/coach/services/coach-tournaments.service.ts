import { httpClient } from "@/core/api/httpClient";
import { mapTournamentToChampionship } from "@/modules/coach/services/coach-tournament.mappers";
import type { Championship, CoachTournamentSearchFilters } from "@/modules/coach/types/championship.types";

type TournamentSearchItemDto = {
  id: string;
  name: string;
  description: string;
  city: string;
  state: string;
  status: string;
  startDate: string;
  endDate: string;
  organizerName?: string | null;
  organizer?: { name?: string | null } | null;
  registeredTeams?: number | null;
  maxTeams?: number | null;
};

export async function getCoachTournamentSearch(
  filters: CoachTournamentSearchFilters,
): Promise<readonly Championship[]> {
  const params: Record<string, string> = {};
  if (filters.name?.trim()) params.name = filters.name.trim();
  if (filters.city?.trim()) params.city = filters.city.trim();
  if (filters.state?.trim()) params.state = filters.state.trim().toUpperCase();

  const response = await httpClient.get<TournamentSearchItemDto[]>("/tournaments/search", { params });
  return response.data.map(mapTournamentToChampionship);
}
