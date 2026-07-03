import type { MyTeamResponse } from "@/modules/team/services/myTeam.service";
import type { TeamPageTeam } from "@/modules/team/types/team-page.types";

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
      position: p.position,
      foot: p.foot,
      height: p.height,
      user: { ...p.user },
    })),
  };
}
