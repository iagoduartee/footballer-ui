import { httpClient } from "@/core/api/httpClient";
import { parseFutsalPosition } from "@/components/PositionBadge";
import type { Position } from "@/shared/types";
import type { TeamPageTeam } from "@/modules/team/types/team-page.types";

function mapRosterPosition(raw: string): Position {
  return parseFutsalPosition(raw) ?? "Fixo";
}

type TeamApiUser = {
  id: string;
  name: string;
  email: string;
  username?: string | null;
  birthdate?: string;
  createdAt: string;
};

export type CoachMyTeamResponse = {
  id: string;
  name: string;
  city: string;
  state: string;
  about?: string | null;
  primaryColor?: string | null;
  secondaryColor?: string | null;
  accentColor?: string | null;
  owner: TeamApiUser;
  coach: {
    id: string;
    licenseLevel: string;
    isAvailableForOffers?: boolean;
    user: TeamApiUser;
  };
  players: Array<{
    id: string;
    position: string;
    foot: string;
    height: number;
    isAvailableForOffers?: boolean;
    user: TeamApiUser;
  }>;
};

export async function getCoachMyTeam() {
  const response = await httpClient.get<CoachMyTeamResponse>("/coaches/me/team");
  return response.data;
}

export function coachMyTeamToTeamPageTeam(api: CoachMyTeamResponse): TeamPageTeam {
  return {
    id: api.id,
    name: api.name,
    city: api.city,
    state: api.state,
    about: api.about ?? null,
    primaryColor: api.primaryColor ?? null,
    secondaryColor: api.secondaryColor ?? null,
    accentColor: api.accentColor ?? null,
    owner: {
      id: api.owner.id,
      name: api.owner.name,
      email: api.owner.email,
      createdAt: api.owner.createdAt,
    },
    coach: {
      id: api.coach.id,
      licenseLevel: api.coach.licenseLevel,
      user: {
        id: api.coach.user.id,
        name: api.coach.user.name,
        email: api.coach.user.email,
        createdAt: api.coach.user.createdAt,
      },
    },
    players: api.players.map((p) => ({
      id: p.id,
      position: mapRosterPosition(p.position),
      foot: p.foot,
      height: p.height,
      user: {
        id: p.user.id,
        name: p.user.name,
        email: p.user.email,
        createdAt: p.user.createdAt,
      },
    })),
  };
}

/**
 * Quando o backend estiver pronto, defina como `true` e confirme o path do DELETE.
 * Ex.: `DELETE /coaches/me/team/players/:rosterPlayerId` autenticado pelo token.
 */
export const COACH_TEAM_PLAYER_REMOVAL_ENABLED = false;

export async function removeCoachTeamPlayer(rosterPlayerId: string): Promise<void> {
  if (!COACH_TEAM_PLAYER_REMOVAL_ENABLED) {
    throw new Error("Remoção de jogador ainda não está disponível. Aguardando contrato da API.");
  }
  await httpClient.delete(`/coaches/me/team/players/${encodeURIComponent(rosterPlayerId)}`);
}
