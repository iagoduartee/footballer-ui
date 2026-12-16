import { parseFutsalPosition } from "@/components/PositionBadge";
import type { MyTeamResponse } from "@/modules/team/services/myTeam.service";
import type { Position } from "@/shared/types";
import type { TeamPageTeam } from "@/modules/team/types/team-page.types";

function mapRosterPosition(raw: string): Position {
  return parseFutsalPosition(raw) ?? "Fixo";
}

export function myTeamToTeamPageTeam(data: MyTeamResponse): TeamPageTeam {
  return {
    id: data.id,
    name: data.name,
    primaryColor: data.primaryColor ?? null,
    secondaryColor: data.secondaryColor ?? null,
    accentColor: data.accentColor ?? null,
    owner: { ...data.owner },
    coach: {
      id: data.coach.id,
      licenseLevel: data.coach.licenseLevel,
      user: { ...data.coach.user },
    },
    players: data.players.map((p) => ({
      id: p.id,
      position: mapRosterPosition(String(p.position)),
      foot: p.foot,
      height: p.height,
      user: { ...p.user },
    })),
  };
}
