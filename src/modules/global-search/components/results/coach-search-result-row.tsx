import { Shield } from "lucide-react";
import { EntityInitials } from "@/modules/global-search/components/results/entity-initials";
import type { GlobalSearchCoach } from "@/modules/global-search/types/global-search.types";

type CoachSearchResultRowProps = {
  readonly coach: GlobalSearchCoach;
};

export function CoachSearchResultRow({ coach }: CoachSearchResultRowProps) {
  return (
    <>
      <EntityInitials name={coach.name} size="lg" />
      <div className="min-w-0 flex-1">
        <div className="truncate text-sm font-semibold text-foreground">{coach.name}</div>
        <div className="mt-0.5 truncate text-[11px] text-muted-foreground">
          Técnico · {coach.teamName}
        </div>
      </div>
      <Shield
        className="h-4 w-4 text-muted-foreground/70 transition-colors group-hover:text-primary"
        aria-hidden
      />
    </>
  );
}
