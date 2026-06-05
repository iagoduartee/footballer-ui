export type ChampionshipStatus = "Upcoming" | "In Progress" | "Finished";

export type RegistrationStatus = "Pending Approval" | "Approved" | "Rejected";

export type ChampionshipMatch = {
  readonly id: string;
  readonly teamA: string;
  readonly teamB: string;
  readonly date: string;
  readonly venue: string;
};

export type Championship = {
  readonly id: string;
  readonly name: string;
  readonly organizer: string;
  readonly description: string;
  readonly city: string;
  readonly state: string;
  readonly status: ChampionshipStatus;
  readonly startDate: string;
  readonly endDate: string;
  readonly registeredTeams: number;
  readonly maxTeams: number;
  readonly upcomingMatches: readonly ChampionshipMatch[];
};

export type CoachTournamentSearchFilters = {
  readonly name?: string;
  readonly city?: string;
  readonly state?: string;
};
