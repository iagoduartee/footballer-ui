export type GlobalSearchTournamentStatus = "upcoming" | "in_progress" | "finished";

export type GlobalSearchPlayer = {
  readonly kind: "player";
  readonly id: string;
  readonly name: string;
  readonly position: string;
  readonly teamName: string;
  readonly averageRating: number;
  readonly avatarUrl?: string | null;
};

export type GlobalSearchTeam = {
  readonly kind: "team";
  readonly id: string;
  readonly name: string;
  readonly coachName?: string;
  readonly city: string;
  readonly state: string;
};

export type GlobalSearchCoach = {
  readonly kind: "coach";
  readonly id: string;
  readonly name: string;
  readonly teamName: string;
};

export type GlobalSearchTournament = {
  readonly kind: "tournament";
  readonly id: string;
  readonly name: string;
  readonly city: string;
  readonly state: string;
  readonly status: GlobalSearchTournamentStatus;
  readonly teamsLabel?: string;
};

export type GlobalSearchItem =
  | GlobalSearchPlayer
  | GlobalSearchTeam
  | GlobalSearchCoach
  | GlobalSearchTournament;

export type GlobalSearchResults = {
  readonly players: readonly GlobalSearchPlayer[];
  readonly teams: readonly GlobalSearchTeam[];
  readonly coaches: readonly GlobalSearchCoach[];
  readonly tournaments: readonly GlobalSearchTournament[];
};

export const GLOBAL_SEARCH_MAX_PER_CATEGORY = 3;
