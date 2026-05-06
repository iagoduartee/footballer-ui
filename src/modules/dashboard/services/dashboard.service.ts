import { httpClient } from "@/core/api/httpClient";
import type { Invite } from "@/modules/invitation/services/invitations.service";
import type { Match, Position } from "@/shared/types";

export type PlayerDashboardHomeResponse = {
  player: {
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
  };
  team: {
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
  pendingInvites: Invite[];
  recentMatches?: Match[];
};

export async function getPlayerDashboardHome() {
  const response = await httpClient.get<PlayerDashboardHomeResponse>("/players/me/home");
  return response.data;
}
