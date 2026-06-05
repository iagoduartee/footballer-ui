export const organizerKeys = {
  all: ["organizer"] as const,
  home: () => [...organizerKeys.all, "home"] as const,
  tournaments: () => [...organizerKeys.all, "tournaments"] as const,
  tournament: (id: string) => [...organizerKeys.all, "tournament", id] as const,
  matchFinalizationContext: (matchId: string) =>
    [...organizerKeys.all, "match-finalization-context", matchId] as const,
  tournamentRegistrations: (tournamentId: string) =>
    [...organizerKeys.all, "tournament-registrations", tournamentId] as const,
  profile: () => [...organizerKeys.all, "profile"] as const,
};
