import { Trophy } from "lucide-react";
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

type TournamentSearchResultRowProps = {
  readonly tournament: GlobalSearchTournament;
};

export function TournamentSearchResultRow({ tournament }: TournamentSearchResultRowProps) {
  const subtitle =
    tournament.teamsLabel ?? `${tournament.city}, ${tournament.state}`;

  return (
    <>
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-amber-500/30 to-amber-500/5 ring-1 ring-amber-500/30">
        <Trophy className="h-4 w-4 text-amber-300" aria-hidden />
      </div>
      <div className="min-w-0 flex-1">
        <div className="truncate text-sm font-semibold text-foreground">{tournament.name}</div>
        <div className="mt-0.5 truncate text-[11px] text-muted-foreground">{subtitle}</div>
      </div>
      <span
        className={cn(
          "inline-flex shrink-0 items-center rounded-md border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider",
          STATUS_STYLES[tournament.status],
        )}
      >
        {STATUS_LABELS[tournament.status]}
      </span>
    </>
  );
}
