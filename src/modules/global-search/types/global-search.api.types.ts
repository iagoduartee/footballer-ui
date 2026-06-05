import type {
  BrazilianStateApi,
  DiscoverPlayerPositionApi,
  DiscoverPlayersSortApi,
} from "@/modules/discover/types/discover-players.api.types";

export type GlobalSearchParamsApi = {
  readonly q?: string;
  readonly position?: readonly DiscoverPlayerPositionApi[];
  readonly minRating?: number;
  readonly minGoals?: number;
  readonly minAssists?: number;
  readonly maxAge?: number;
  readonly city?: string;
  readonly state?: BrazilianStateApi;
  readonly isAvailableForOffers?: boolean;
  readonly onlyWithAchievements?: boolean;
  readonly sort?: DiscoverPlayersSortApi;
};

export type GlobalSearchPlayerApi = {
  readonly id: string;
  readonly name: string;
  readonly position: string;
  readonly averageRating: number | null;
  readonly teamName: string;
  readonly avatarUrl?: string | null;
  readonly totalGoals?: number;
  readonly totalAssists?: number;
  readonly mvpCount?: number;
  readonly age?: number | null;
  readonly city?: string | null;
  readonly state?: BrazilianStateApi | string | null;
  readonly isAvailableForOffers?: boolean;
};

export type GlobalSearchCoachApi = {
  readonly id: string;
  readonly name: string;
  readonly currentTeamName: string;
};

export type GlobalSearchTeamApi = {
  readonly id: string;
  readonly name: string;
  readonly city: string;
  readonly state: string;
  readonly coachName?: string | null;
};

export type GlobalSearchTournamentApi = {
  readonly id: string;
  readonly name: string;
  readonly description?: string;
  readonly city: string;
  readonly state: string;
  readonly status: string;
  readonly startDate?: string;
  readonly endDate?: string;
  readonly organizerName?: string | null;
  readonly organizer?: { readonly name?: string | null } | null;
  readonly registeredTeams?: number | null;
  readonly maxTeams?: number | null;
};

export type GlobalSearchResponseApi = {
  readonly players?: readonly GlobalSearchPlayerApi[] | null;
  readonly coaches?: readonly GlobalSearchCoachApi[] | null;
  readonly teams?: readonly GlobalSearchTeamApi[] | null;
  readonly tournaments?: readonly GlobalSearchTournamentApi[] | null;
};
