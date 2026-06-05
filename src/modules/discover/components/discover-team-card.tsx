import { useNavigate } from "react-router-dom";
import { Users as UsersIcon } from "lucide-react";
import { TeamCrest } from "@/components/TeamCrest";
import { getGlobalSearchItemPath } from "@/modules/global-search/utils/global-search-navigation";
import type { GlobalSearchTeam } from "@/modules/global-search/types/global-search.types";
import { toOpponentShort } from "@/shared/utils";

type DiscoverTeamCardProps = {
  readonly team: GlobalSearchTeam;
};

export function DiscoverTeamCard({ team }: DiscoverTeamCardProps) {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(getGlobalSearchItemPath(team));
  };

  const subtitle = team.coachName
    ? `Técnico · ${team.coachName}`
    : `${team.city}/${team.state}`;

  return (
    <article
      role="button"
      tabIndex={0}
      onClick={handleClick}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          handleClick();
        }
      }}
      className="group cursor-pointer rounded-2xl border border-border bg-card p-4 transition-all hover:-translate-y-0.5 hover:border-primary/40"
    >
      <div className="flex items-start gap-3">
        <TeamCrest short={toOpponentShort(team.name)} size="lg" />
        <div className="min-w-0 flex-1">
          <h3 className="truncate font-display text-base font-bold">{team.name}</h3>
          <div className="mt-0.5 truncate text-xs text-muted-foreground">{subtitle}</div>
          <div className="mt-2 inline-flex items-center gap-1 rounded-full bg-muted px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
            <UsersIcon className="h-2.5 w-2.5" aria-hidden />
            Elenco ativo
          </div>
        </div>
      </div>
    </article>
  );
}
