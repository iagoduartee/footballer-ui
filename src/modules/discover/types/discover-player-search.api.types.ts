import type { Position } from "@/shared/types";

export type PlayerProfileSearchUserApi = {
  readonly id: string;
  readonly name: string;
  readonly email: string;
  readonly username: string | null;
  readonly birthdate: string;
  readonly createdAt: string;
};

export type PlayerProfileSearchPlayerApi = {
  readonly id: string;
  readonly position: Position | string;
  readonly foot: string;
  readonly height: number;
  readonly isAvailableForOffers: boolean;
  readonly user: PlayerProfileSearchUserApi;
};

export type PlayerProfileSearchTeamCoachApi = {
  readonly id: string;
  readonly name: string;
};

export type PlayerProfileSearchTeamApi = {
  readonly id: string;
  readonly name: string;
  readonly coach: PlayerProfileSearchTeamCoachApi;
};

export type PlayerProfileSearchApiItem = {
  readonly player: PlayerProfileSearchPlayerApi;
  readonly team: PlayerProfileSearchTeamApi | null;
};
