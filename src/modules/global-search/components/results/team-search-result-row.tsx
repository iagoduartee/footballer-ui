import { Users } from "lucide-react";
import { TeamCrest } from "@/components/TeamCrest";
import type { GlobalSearchTeam } from "@/modules/global-search/types/global-search.types";
import { toOpponentShort } from "@/shared/utils";

type TeamSearchResultRowProps = {
  readonly team: GlobalSearchTeam;
};

export function TeamSearchResultRow({ team }: TeamSearchResultRowProps) {
  const subtitle = team.coachName
    ? `Técnico atual · ${team.coachName}`
    : `${team.city}/${team.state}`;

  return (
    <>
      <TeamCrest short={toOpponentShort(team.name)} size="sm" />
      <div className="min-w-0 flex-1">
        <div className="truncate text-sm font-semibold text-foreground">{team.name}</div>
        <div className="mt-0.5 truncate text-[11px] text-muted-foreground">{subtitle}</div>
      </div>
      <Users
        className="h-4 w-4 text-muted-foreground/70 transition-colors group-hover:text-primary"
        aria-hidden
      />
    </>
  );
}
