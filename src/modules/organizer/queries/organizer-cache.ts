import type { QueryClient } from "@tanstack/react-query";
import { organizerKeys } from "@/modules/organizer/queries/organizer.keys";
import type { OrganizerHomeData, Tournament } from "@/modules/organizer/types/organizer.types";

function mergeTournamentsWithActive(
  tournaments: readonly Tournament[],
  activeTournament: Tournament | null | undefined,
): readonly Tournament[] {
  if (!activeTournament) {
    return tournaments;
  }

  if (tournaments.some((tournament) => tournament.id === activeTournament.id)) {
    return tournaments;
  }

  return [activeTournament, ...tournaments];
}

export function findCachedOrganizerTournament(
  queryClient: QueryClient,
  tournamentId: string,
): Tournament | undefined {
  const cachedTournaments = queryClient.getQueryData<readonly Tournament[]>(
    organizerKeys.tournaments(),
  );
  const fromList = cachedTournaments?.find((item) => item.id === tournamentId);
  if (fromList) {
    return fromList;
  }

  const home = queryClient.getQueryData<OrganizerHomeData>(organizerKeys.home());
  if (home?.activeTournament?.id === tournamentId) {
    return home.activeTournament;
  }

  return home?.tournaments.find((item) => item.id === tournamentId);
}

export function upsertOrganizerTournament(
  queryClient: QueryClient,
  tournament: Tournament,
): void {
  queryClient.setQueryData<readonly Tournament[]>(organizerKeys.tournaments(), (current) => {
    const list = current ?? [];
    const existingIndex = list.findIndex((item) => item.id === tournament.id);

    if (existingIndex === -1) {
      return [tournament, ...list];
    }

    return list.map((item, index) => (index === existingIndex ? tournament : item));
  });
}

export function seedOrganizerTournamentsFromHome(
  queryClient: QueryClient,
  tournaments: readonly Tournament[],
  activeTournament?: Tournament | null,
): void {
  queryClient.setQueryData<readonly Tournament[]>(
    organizerKeys.tournaments(),
    mergeTournamentsWithActive(tournaments, activeTournament),
  );
}

export function invalidateOrganizerScope(queryClient: QueryClient): void {
  void queryClient.invalidateQueries({ queryKey: organizerKeys.all });
}
