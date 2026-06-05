import type {
  BrazilianStateApi,
  DiscoverPlayerPositionApi,
  DiscoverPlayersSortApi,
} from "@/modules/discover/types/discover-players.api.types";
import type {
  GlobalSearchCoach,
  GlobalSearchTeam,
  GlobalSearchTournament,
} from "@/modules/global-search/types/global-search.types";
import type { Position } from "@/shared/types";

export type DiscoverTab = "players" | "coaches" | "teams" | "tournaments";

export type DiscoverSort = DiscoverPlayersSortApi;

export type DiscoverPlayer = {
  readonly id: string;
  readonly name: string;
  readonly position: string;
  readonly parsedPosition: Position | null;
  readonly averageRating: number | null;
  readonly totalGoals: number;
  readonly totalAssists: number;
  readonly mvpCount: number;
  readonly teamName: string;
  readonly age: number | null;
  readonly city: string | null;
  readonly state: string | null;
  readonly isAvailableForOffers: boolean;
};

export type DiscoverPlayersParams = {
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
  readonly sort?: DiscoverSort;
};

export type DiscoverPlayersResult = {
  readonly total: number;
  readonly players: readonly DiscoverPlayer[];
};

export type DiscoverSearchResult = {
  readonly players: readonly DiscoverPlayer[];
  readonly coaches: readonly GlobalSearchCoach[];
  readonly teams: readonly GlobalSearchTeam[];
  readonly tournaments: readonly GlobalSearchTournament[];
};

export type DiscoverEntityCounts = {
  readonly players: number;
  readonly coaches: number;
  readonly teams: number;
  readonly tournaments: number;
};

export const DISCOVER_POSITIONS: readonly Position[] = [
  "Goleiro",
  "Fixo",
  "Ala Esquerda",
  "Ala Direita",
  "Pivo",
] as const;

export const BRAZILIAN_STATES: readonly BrazilianStateApi[] = [
  "AC",
  "AL",
  "AP",
  "AM",
  "BA",
  "CE",
  "DF",
  "ES",
  "GO",
  "MA",
  "MT",
  "MS",
  "MG",
  "PA",
  "PB",
  "PR",
  "PE",
  "PI",
  "RJ",
  "RN",
  "RS",
  "RO",
  "RR",
  "SC",
  "SP",
  "SE",
  "TO",
] as const;

export const DISCOVER_PAGE_SIZE = 9;
export const DISCOVER_MAX_QUERY_LENGTH = 100;
export const DISCOVER_API_MAX_PLAYERS = 50;

export const DISCOVER_MIN_RATING = 5;
export const DISCOVER_MAX_RATING = 9.5;
export const DISCOVER_MIN_AGE = 17;
export const DISCOVER_MAX_AGE_SLIDER = 40;
export const DISCOVER_MAX_GOALS = 20;
export const DISCOVER_MAX_ASSISTS = 15;

/** Valores iniciais da UI — filtros inativos; não são enviados à API até o usuário ajustar. */
export const DISCOVER_INITIAL_MIN_RATING = 0;
export const DISCOVER_INITIAL_MIN_GOALS = 0;
export const DISCOVER_INITIAL_MIN_ASSISTS = 0;
export const DISCOVER_INITIAL_MAX_AGE = DISCOVER_MAX_AGE_SLIDER;
