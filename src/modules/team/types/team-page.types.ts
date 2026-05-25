import type { Position } from "@/shared/types";

export type TeamPageRosterUser = {
  id: string;
  name: string;
  email: string;
  createdAt: string;
};

export type TeamPageRosterPlayer = {
  id: string;
  position: Position;
  foot: string;
  height: number;
  user: TeamPageRosterUser;
};

export type TeamPageTeam = {
  id: string;
  name: string;
  owner: {
    id: string;
    name: string;
    email: string;
    createdAt: string;
  };
  coach: {
    id: string;
    licenseLevel: string;
    user: TeamPageRosterUser;
  };
  players: TeamPageRosterPlayer[];
};
