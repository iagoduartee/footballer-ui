import { useNavigate } from "react-router-dom";
import { Trophy } from "lucide-react";
import { getGlobalSearchItemPath } from "@/modules/global-search/utils/global-search-navigation";
import type {
  GlobalSearchTournament,
  GlobalSearchTournamentStatus,
} from "@/modules/global-search/types/global-search.types";
import { cn } from "@/shared/utils";

const STATUS_LABELS: Record<GlobalSearchTournamentStatus, string> = {
  upcoming: "Em breve",
  in_progress: "Em andamento",
  finished: "Finalizado",
};

const STATUS_STYLES: Record<GlobalSearchTournamentStatus, string> = {
  upcoming: "border-info/30 bg-info/15 text-info",
  in_progress: "border-primary/30 bg-primary/15 text-primary",
  finished: "border-emerald-500/30 bg-emerald-500/15 text-emerald-600 dark:text-emerald-400",
};

type DiscoverTournamentCardProps = {
  readonly tournament: GlobalSearchTournament;
};

export function DiscoverTournamentCard({ tournament }: DiscoverTournamentCardProps) {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(getGlobalSearchItemPath(tournament));
  };

  const subtitle =
    tournament.teamsLabel ?? `${tournament.city}, ${tournament.state}`;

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
      className="group cursor-pointer rounded-2xl border border-border bg-card p-4 transition-all hover:-translate-y-0.5 hover:border-amber-400/40"
    >
      <div className="flex items-start gap-3">
        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-400/30 to-amber-400/5 ring-1 ring-amber-400/30">
          <Trophy className="h-6 w-6 text-amber-300" aria-hidden />
        </div>
        <div className="min-w-0 flex-1">
          <h3 className="truncate font-display text-base font-bold">{tournament.name}</h3>
          <div className="mt-0.5 truncate text-xs text-muted-foreground">{subtitle}</div>
          <span
            className={cn(
              "mt-2 inline-flex items-center rounded-md border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider",
              STATUS_STYLES[tournament.status],
            )}
          >
            {STATUS_LABELS[tournament.status]}
          </span>
        </div>
      </div>
    </article>
  );
}
