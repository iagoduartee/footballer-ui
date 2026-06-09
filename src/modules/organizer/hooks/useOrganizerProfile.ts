import { useMemo } from "react";
import { useOrganizerHomeQuery } from "@/modules/organizer/queries/useOrganizerHomeQuery";
import { useOrganizerTournamentsQuery } from "@/modules/organizer/queries/useOrganizerTournamentsQuery";
import { getOrganizerMatches } from "@/modules/organizer/services/organizer.service";
import type {
  OrganizerProfile,
  OrganizerProfileStats,
} from "@/modules/organizer/types/organizer.types";

const PLACEHOLDER_ORGANIZER: OrganizerProfile = {
  name: "Organizador",
  role: "Organizador de torneios",
  organization: "Pitch11 Federation",
};

function buildStats(tournaments: readonly { status: string }[]): OrganizerProfileStats {
  const matches = getOrganizerMatches();

  return {
    tournamentsCount: tournaments.length,
    matchesCount: matches.length,
    activeCount: tournaments.filter((tournament) => tournament.status === "In Progress").length,
    finishedCount: tournaments.filter((tournament) => tournament.status === "Finished").length,
  };
}

export function useOrganizerProfile() {
  const homeQuery = useOrganizerHomeQuery();
  const tournamentsQuery = useOrganizerTournamentsQuery();

  const organizer = useMemo<OrganizerProfile>(() => {
    const homeOrganizer = homeQuery.data?.organizer;

    if (!homeOrganizer) {
      return PLACEHOLDER_ORGANIZER;
    }

    return {
      name: homeOrganizer.name,
      role: PLACEHOLDER_ORGANIZER.role,
      organization: PLACEHOLDER_ORGANIZER.organization,
    };
  }, [homeQuery.data?.organizer]);

  const stats = useMemo(() => {
    const tournaments = tournamentsQuery.data ?? homeQuery.data?.tournaments ?? [];
    return buildStats(tournaments);
  }, [tournamentsQuery.data, homeQuery.data?.tournaments]);

  return {
    organizer,
    stats,
    isLoading: homeQuery.isLoading || tournamentsQuery.isLoading,
    error:
      homeQuery.error instanceof Error
        ? homeQuery.error.message
        : tournamentsQuery.error instanceof Error
          ? tournamentsQuery.error.message
          : null,
  };
}
