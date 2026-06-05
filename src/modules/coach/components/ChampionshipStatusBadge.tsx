import { cn } from "@/shared/utils";
import type { ChampionshipStatus, RegistrationStatus } from "@/modules/coach/types/championship.types";

const statusStyles: Record<ChampionshipStatus, string> = {
  Upcoming: "border-info/30 bg-info/15 text-info",
  "In Progress": "border-primary/30 bg-primary/15 text-primary",
  Finished: "border-emerald-500/30 bg-emerald-500/15 text-emerald-600 dark:text-emerald-400",
};

const registrationStyles: Record<RegistrationStatus, string> = {
  "Pending Approval": "border-amber-500/30 bg-amber-500/15 text-amber-600 dark:text-amber-400",
  Approved: "border-emerald-500/30 bg-emerald-500/15 text-emerald-600 dark:text-emerald-400",
  Rejected: "border-destructive/30 bg-destructive/15 text-destructive",
};

type ChampionshipStatusBadgeProps = {
  readonly status: ChampionshipStatus;
};

export function ChampionshipStatusBadge({ status }: ChampionshipStatusBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider",
        statusStyles[status],
      )}
    >
      {status === "Upcoming" ? "Em breve" : status === "In Progress" ? "Em andamento" : "Finalizado"}
    </span>
  );
}

type RegistrationBadgeProps = {
  readonly status: RegistrationStatus;
};

export function RegistrationBadge({ status }: RegistrationBadgeProps) {
  const label =
    status === "Pending Approval" ? "Pendente" : status === "Approved" ? "Aprovada" : "Recusada";

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wider",
        registrationStyles[status],
      )}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {label}
    </span>
  );
}
