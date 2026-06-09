import { MockValue } from "@/modules/organizer/components/MockValue";
import { cn } from "@/shared/utils";
import type {
  MatchStatus,
  RegistrationStatus,
  TournamentStatus,
} from "@/modules/organizer/types/organizer.types";

const matchStatusStyles: Record<MatchStatus, string> = {
  Scheduled: "border-border bg-muted/50 text-muted-foreground",
  Live: "border-primary/30 bg-primary/10 text-primary animate-pulse",
  Finished: "border-border bg-muted text-foreground",
  Postponed: "border-yellow-500/30 bg-yellow-500/10 text-yellow-600 dark:text-yellow-500",
};

const tournamentStatusStyles: Record<TournamentStatus, string> = {
  Draft: "border-border bg-muted/50 text-muted-foreground",
  Upcoming: "border-info/30 bg-info/15 text-info",
  "In Progress": "border-primary/30 bg-primary/10 text-primary",
  Finished: "border-border bg-muted text-foreground",
};

type MatchStatusBadgeProps = {
  readonly status: MatchStatus;
};

export function getMatchStatusLabel(status: MatchStatus) {
  if (status === "Scheduled") return "Agendada";
  if (status === "Live") return "Ao vivo";
  if (status === "Finished") return "Finalizada";
  return "Adiada";
}

export function MatchStatusBadge({ status }: MatchStatusBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wider",
        matchStatusStyles[status],
      )}
    >
      {status === "Live" && <span className="h-1.5 w-1.5 rounded-full bg-current" />}
      {getMatchStatusLabel(status)}
    </span>
  );
}

type TournamentStatusBadgeProps = {
  readonly status: TournamentStatus;
};

function getTournamentStatusLabel(status: TournamentStatus) {
  if (status === "Draft") return "Rascunho";
  if (status === "Upcoming") return "Em breve";
  if (status === "In Progress") return "Em andamento";
  return "Finalizado";
}

export function TournamentStatusBadge({ status }: TournamentStatusBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider",
        tournamentStatusStyles[status],
      )}
    >
      {getTournamentStatusLabel(status)}
    </span>
  );
}

const registrationStatusStyles: Record<RegistrationStatus, string> = {
  Pending: "border-amber-500/40 bg-amber-500/10 text-amber-500",
  Approved: "border-primary/40 bg-primary/10 text-primary",
  Rejected: "border-destructive/40 bg-destructive/10 text-destructive",
};

type RegistrationStatusBadgeProps = {
  readonly status: RegistrationStatus;
  readonly isMock?: boolean;
};

function getRegistrationStatusLabel(status: RegistrationStatus) {
  if (status === "Pending") return "Pendente";
  if (status === "Approved") return "Aprovado";
  return "Rejeitado";
}

export function RegistrationStatusBadge({
  status,
  isMock = true,
}: RegistrationStatusBadgeProps) {
  const label = getRegistrationStatusLabel(status);

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider",
        registrationStatusStyles[status],
      )}
    >
      {isMock ? <MockValue>{label}</MockValue> : label}
    </span>
  );
}
