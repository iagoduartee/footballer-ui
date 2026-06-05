import { useNavigate } from "react-router-dom";
import { Shield } from "lucide-react";
import { toInitials } from "@/modules/global-search/components/results/entity-initials";
import { getGlobalSearchItemPath } from "@/modules/global-search/utils/global-search-navigation";
import type { GlobalSearchCoach } from "@/modules/global-search/types/global-search.types";

type DiscoverCoachCardProps = {
  readonly coach: GlobalSearchCoach;
};

export function DiscoverCoachCard({ coach }: DiscoverCoachCardProps) {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(getGlobalSearchItemPath(coach));
  };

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
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-muted to-muted/40 font-display text-base font-bold ring-1 ring-border">
          {toInitials(coach.name)}
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <h3 className="truncate font-display text-base font-bold">{coach.name}</h3>
            <Shield className="h-3.5 w-3.5 text-primary" aria-hidden />
          </div>
          <div className="mt-0.5 truncate text-xs text-muted-foreground">
            Técnico · {coach.teamName}
          </div>
        </div>
      </div>
    </article>
  );
}
