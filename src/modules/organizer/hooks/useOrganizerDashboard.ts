import { useCallback } from "react";
import { useOrganizerHomeQuery } from "@/modules/organizer/queries/useOrganizerHomeQuery";
import { useScheduleOrganizerMatchMutation } from "@/modules/organizer/queries/useScheduleOrganizerMatchMutation";
import type { ScheduleOrganizerMatchInput } from "@/modules/organizer/types/organizer.types";

export function useOrganizerDashboard() {
  const { data, isLoading, error } = useOrganizerHomeQuery();
  const scheduleMatchMutation = useScheduleOrganizerMatchMutation();

  const scheduleMatch = useCallback(
    (input: ScheduleOrganizerMatchInput) => scheduleMatchMutation.mutateAsync(input),
    [scheduleMatchMutation],
  );

  return {
    organizer: data?.organizer ?? null,
    tournaments: data?.tournaments ?? [],
    activeTournament: data?.activeTournament ?? null,
    upcomingMatches: data?.upcomingMatches ?? [],
    recentMatches: data?.recentMatches ?? [],
    isLoading,
    error: error instanceof Error ? error.message : error ? String(error) : null,
    scheduleMatch,
    isSchedulingMatch: scheduleMatchMutation.isPending,
  };
}
