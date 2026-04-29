import type { Position, MemberStatus, InvitationStatus } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

const positionStyles: Record<Position, string> = {
  GK: "bg-warning/15 text-warning border-warning/30",
  DEF: "bg-info/15 text-info border-info/30",
  MID: "bg-primary/15 text-primary border-primary/30",
  FWD: "bg-destructive/15 text-destructive border-destructive/30",
};

export function PositionBadge({ position }: { position: Position }) {
  return (
    <span
      className={cn(
        "inline-flex h-6 min-w-9 items-center justify-center rounded-md border px-1.5 font-mono text-[11px] font-semibold tracking-wider",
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
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-xs font-medium",
        statusStyles[status],
      )}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {status}
    </span>
  );
}

const invitationStyles: Record<InvitationStatus, string> = {
  Pending: "bg-warning/15 text-warning border-warning/30",
  Accepted: "bg-success/15 text-success border-success/30",
  Rejected: "bg-destructive/15 text-destructive border-destructive/30",
};

export function InvitationBadge({ status }: { status: InvitationStatus }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-xs font-medium",
        invitationStyles[status],
      )}
    >
      {status}
    </span>
  );
}
