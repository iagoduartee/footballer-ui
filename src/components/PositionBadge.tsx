import type { InviteStatus, MemberStatus, Position } from "@/shared/types";
import { cn } from "@/shared/utils";

const positionStyles: Record<Position, string> = {
  Goleiro: "bg-warning/15 text-warning border-warning/30",
  Fixo: "bg-info/15 text-info border-info/30",
  "Ala Esquerda": "bg-primary/15 text-primary border-primary/30",
  "Ala Direita": "bg-secondary/25 text-secondary-foreground border-secondary/40",
  Pivo: "bg-destructive/15 text-destructive border-destructive/30",
};

const POSITION_COMPACT_LABEL: Record<Position, string> = {
  Goleiro: "Goleiro",
  Fixo: "Fixo",
  "Ala Esquerda": "Ala Esq.",
  "Ala Direita": "Ala Dir.",
  Pivo: "Pivo",
};

export function formatPositionLabel(position: Position): string {
  return position;
}

export function formatStoredPositionLabel(value: string | null | undefined): string {
  const trimmed = value?.trim() ?? "";
  if (!trimmed) return "";
  const parsed = parseFutsalPosition(trimmed);
  return parsed ? formatPositionLabel(parsed) : trimmed;
}

type PositionBadgeProps = {
  readonly position: string;
  readonly size?: "default" | "compact";
};

const positionSizeStyles = {
  default: "h-6 px-2 text-[11px]",
  compact: "h-5 max-w-[5.5rem] shrink-0 truncate px-1.5 text-[10px]",
} as const;

export function PositionBadge({ position, size = "default" }: PositionBadgeProps) {
  const parsed = parseFutsalPosition(position);
  const label = parsed
    ? size === "compact"
      ? POSITION_COMPACT_LABEL[parsed]
      : formatPositionLabel(parsed)
    : position.trim();
  return (
    <span
      className={cn(
        "inline-flex items-center justify-center rounded-md border font-semibold",
        positionSizeStyles[size],
        parsed
          ? positionStyles[parsed]
          : "border-border bg-muted/50 text-muted-foreground",
      )}
      title={parsed ? formatPositionLabel(parsed) : position}
    >
      {label}
    </span>
  );
}

const FUTSAL_POSITIONS = new Set<string>([
  "Goleiro",
  "Fixo",
  "Ala Esquerda",
  "Ala Direita",
  "Pivo",
]);

const API_POSITION_MAP: Record<string, Position> = {
  GOLEIRO: "Goleiro",
  GK: "Goleiro",
  FIXO: "Fixo",
  DEF: "Fixo",
  PIVO: "Pivo",
  PIVÔ: "Pivo",
  ALA: "Ala Esquerda",
  "ALA ESQUERDA": "Ala Esquerda",
  "ALA_ESQUERDA": "Ala Esquerda",
  "ALA DIREITA": "Ala Direita",
  "ALA_DIREITA": "Ala Direita",
  ATA: "Pivo",
  ATACANTE: "Pivo",
  FWD: "Pivo",
  MEI: "Ala Esquerda",
  MEIO: "Ala Esquerda",
  MID: "Ala Esquerda",
  ZAG: "Fixo",
  ZAGUEIRO: "Fixo",
};

export function parseFutsalPosition(value: string): Position | null {
  const trimmed = value.trim();
  if (!trimmed) return null;

  const normalized = trimmed.toUpperCase().replace(/_/g, " ");
  const fromApi =
    API_POSITION_MAP[trimmed.toUpperCase()] ?? API_POSITION_MAP[normalized];
  if (fromApi) return fromApi;

  return FUTSAL_POSITIONS.has(trimmed) ? (trimmed as Position) : null;
}

/** `PositionBadge` quando o texto coincide com uma posicao de futsal da app; senao pill neutra (ou em dash). */
export function FutsalPositionBadge({ value }: { value: string }) {
  const trimmed = value.trim();
  if (!trimmed || trimmed === "N/A") {
    return (
      <span
        className="inline-flex h-6 min-w-[1.75rem] shrink-0 items-center justify-center rounded-md border border-border bg-muted/50 px-1.5 text-[10px] font-medium text-muted-foreground"
        title="Posição desconhecida"
      >
        —
      </span>
    );
  }
  const pos = parseFutsalPosition(trimmed);
  if (pos) {
    return <PositionBadge position={pos} />;
  }
  return (
    <span
      className="inline-flex h-6 max-w-[6rem] shrink-0 items-center justify-center truncate rounded-md border border-border bg-muted/50 px-1.5 text-[10px] font-semibold text-muted-foreground"
      title={trimmed}
    >
      {trimmed}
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
