import { httpClient } from "@/core/api/httpClient";
import type { Position } from "@/shared/types";

export type MyTeamResponse = {
  id: string;
  name: string;
  primaryColor?: string | null;
  secondaryColor?: string | null;
  accentColor?: string | null;
  owner: {
    id: string;
    name: string;
    email: string;
    createdAt: string;
  };
  coach: {
    id: string;
    licenseLevel: string;
    user: {
      id: string;
      name: string;
      email: string;
      createdAt: string;
    };
  };
  players: Array<{
    id: string;
    position: Position;
    foot: string;
    height: number;
    user: {
      id: string;
      name: string;
      email: string;
      createdAt: string;
    };
  }>;
};

export async function getMyTeam() {
  const response = await httpClient.get<MyTeamResponse>("/teams/me");
  return response.data;
}
