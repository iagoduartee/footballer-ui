import { MockValue } from "@/modules/organizer/components/MockValue";
import { cn } from "@/shared/utils";
import type {
  MatchStatus,
  RegistrationStatus,
  TournamentStatus,
} from "@/modules/organizer/types/organizer.types";

const matchStatusStyles: Record<MatchStatus, string> = {
  Scheduled: "border-border bg-muted/50 text-muted-foreground",
  Finished: "border-border bg-muted text-foreground",
  Cancelled: "border-destructive/30 bg-destructive/10 text-destructive",
};

const tournamentStatusStyles: Record<TournamentStatus, string> = {
  Draft: "border-border bg-muted/50 text-muted-foreground",
  Upcoming: "border-info/30 bg-info/15 text-info",
  "In Progress": "border-primary/30 bg-primary/10 text-primary",
  Finished: "border-border bg-muted text-foreground",
  Canceled: "border-destructive/30 bg-destructive/10 text-destructive",
};

type MatchStatusBadgeProps = {
  readonly status: MatchStatus;
};

export function getMatchStatusLabel(status: MatchStatus) {
  if (status === "Scheduled") return "Agendada";
  if (status === "Finished") return "Finalizada";
  return "Cancelada";
}

export function MatchStatusBadge({ status }: MatchStatusBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wider",
        matchStatusStyles[status],
      )}
    >
      {getMatchStatusLabel(status)}
    </span>
  );
}

type TournamentStatusBadgeProps = {
  readonly status: TournamentStatus;
};

export function getTournamentStatusLabel(status: TournamentStatus) {
  if (status === "Draft") return "Rascunho";
  if (status === "Upcoming") return "Em breve";
  if (status === "In Progress") return "Em andamento";
  if (status === "Canceled") return "Cancelado";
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
