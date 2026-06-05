export const coachKeys = {
  all: ["coach"] as const,
  tournamentSearch: (name: string, city: string, state: string) =>
    [...coachKeys.all, "tournaments", "search", name, city, state] as const,
  registrations: (status = "all") => [...coachKeys.all, "registrations", status] as const,
};
