import { parseFutsalPosition } from "@/components/PositionBadge";
import { httpClient } from "@/core/api/httpClient";
import type { Position } from "@/shared/types";
import type { TeamPageTeam } from "@/modules/team/types/team-page.types";

type PublicTeamApiUser = {
  readonly id: string;
  readonly name: string;
  readonly email: string;
  readonly createdAt: string;
};

export type PublicTeamResponse = {
  readonly id: string;
  readonly name: string;
  readonly city: string | null;
  readonly state: string | null;
  readonly about: string | null;
  readonly primaryColor?: string | null;
  readonly secondaryColor?: string | null;
  readonly accentColor?: string | null;
  readonly owner: PublicTeamApiUser;
  readonly coach: {
    readonly id: string;
    readonly licenseLevel: string;
    readonly user: PublicTeamApiUser;
  };
  readonly players: readonly {
    readonly id: string;
    readonly position: Position;
    readonly foot: string;
    readonly height: number;
    readonly user: PublicTeamApiUser;
  }[];
};

export function mapPublicTeamToTeamPage(api: PublicTeamResponse): TeamPageTeam {
  return {
    id: api.id,
    name: api.name,
    city: api.city ?? undefined,
    state: api.state ?? undefined,
    about: api.about,
    primaryColor: api.primaryColor ?? null,
    secondaryColor: api.secondaryColor ?? null,
    accentColor: api.accentColor ?? null,
    owner: { ...api.owner },
    coach: {
      id: api.coach.id,
      licenseLevel: api.coach.licenseLevel,
      user: { ...api.coach.user },
    },
    players: api.players.map((player) => ({
      id: player.id,
      position: parseFutsalPosition(player.position) ?? player.position,
      foot: player.foot,
      height: player.height,
      user: { ...player.user },
    })),
  };
}

export async function getPublicTeam(teamId: string, signal?: AbortSignal): Promise<TeamPageTeam> {
  const response = await httpClient.get<PublicTeamResponse>(`/teams/${teamId}`, { signal });
  return mapPublicTeamToTeamPage(response.data);
}
