import type { InviteStatus, MemberStatus, Position } from "@/shared/types";
import { cn } from "@/shared/utils";

const positionStyles: Record<Position, string> = {
  Goleiro: "bg-warning/15 text-warning border-warning/30",
  Fixo: "bg-info/15 text-info border-info/30",
  "Ala Esquerda": "bg-primary/15 text-primary border-primary/30",
  "Ala Direita": "bg-secondary/25 text-secondary-foreground border-secondary/40",
  Pivo: "bg-destructive/15 text-destructive border-destructive/30",
};

export function PositionBadge({ position }: { position: Position }) {
  return (
    <span
      className={cn(
        "inline-flex h-6 items-center justify-center rounded-md border px-2 text-[11px] font-semibold",
        positionStyles[position],
      )}
    >
      {position}
    </span>
  );
}

const statusStyles: Record<MemberStatus, string> = {
  Active: "bg-success/15 text-success",
  Injured: "bg-destructive/15 text-destructive",
  Suspended: "bg-warning/15 text-warning",
  Reserve: "bg-muted text-muted-foreground",
};

export function StatusDot({ status }: { status: MemberStatus }) {
  const statusLabel: Record<MemberStatus, string> = {
    Active: "Ativo",
    Injured: "Lesionado",
    Suspended: "Suspenso",
    Reserve: "Reserva",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-xs font-medium",
        statusStyles[status],
      )}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {statusLabel[status]}
    </span>
  );
}

const invitationStyles: Record<InviteStatus, string> = {
  PENDING: "bg-warning/15 text-warning border-warning/30",
  ACCEPTED: "bg-success/15 text-success border-success/30",
  REJECTED: "bg-destructive/15 text-destructive border-destructive/30",
};

export function InvitationBadge({ status }: { status: InviteStatus }) {
  const statusLabel: Record<InviteStatus, string> = {
    PENDING: "Pendente",
    ACCEPTED: "Aceito",
    REJECTED: "Recusado",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-xs font-medium",
        invitationStyles[status],
      )}
    >
      {statusLabel[status]}
    </span>
  );
}
