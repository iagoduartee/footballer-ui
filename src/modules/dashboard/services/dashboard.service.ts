import { httpClient } from "@/core/api/httpClient";
import type { Invite } from "@/modules/invitation/services/invitations.service";
import type { InviteStatus, Match, Position } from "@/shared/types";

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

export type CoachDashboardHomeResponse = {
  coach: {
    id: string;
    licenseLevel: string;
    isAvailableForOffers: boolean;
    user: {
      id: string;
      name: string;
      email: string;
      username: string | null;
      birthdate: string | null;
      createdAt: string;
    };
  };
  team: {
    id: string;
    name: string;
    pendingInvites: Array<{
      id: string;
      playerId: string;
      playerName: string;
      /** Posicao de futsal do jogador convidado (ex.: Fixo), quando o backend envia. */
      playerPosition?: string | null;
      /** Alternativa se a API expuser apenas `position` no item do convite. */
      position?: string | null;
      status: InviteStatus;
      createdAt: string;
      respondedAt: string | null;
      message: string | null;
    }>;
  };
};

export async function getCoachDashboardHome() {
  const response = await httpClient.get<CoachDashboardHomeResponse>("/coaches/me/home");
  return response.data;
}
