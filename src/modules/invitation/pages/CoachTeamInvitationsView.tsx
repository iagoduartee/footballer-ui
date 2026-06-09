import { Calendar, Inbox, Loader2, X } from "lucide-react";
import type { InviteStatus } from "@/shared/types";
import { Button } from "@/shared/components/ui/button";
import { FutsalPositionBadge, InvitationBadge } from "@/components/PositionBadge";
import { cn, formatMatchDate } from "@/shared/utils";
import { useCoachTeamInvitations } from "@/modules/invitation/hooks/useCoachTeamInvitations";
import type { Invite } from "@/modules/invitation/services/invitations.service";

const tabs: { key: InviteStatus; label: string }[] = [
  { key: "PENDING", label: "Pendentes" },
  { key: "ACCEPTED", label: "Aceitos" },
  { key: "REJECTED", label: "Recusados" },
];

function initials(name: string): string {
  return name
    .split(" ")
    .filter(Boolean)
    .map((w) => w[0]?.toUpperCase() ?? "")
    .slice(0, 2)
    .join("");
}

export function CoachTeamInvitationsView() {
  const { active, setActive, counts, filtered, isLoading, error } = useCoachTeamInvitations();

  const statusLabel: Record<InviteStatus, string> = {
    PENDING: "pendente",
    ACCEPTED: "aceito",
    REJECTED: "recusado",
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6 lg:px-8">
      <div className="mb-6">
        <p className="text-xs uppercase tracking-widest text-muted-foreground">Convites</p>
        <h1 className="font-display text-3xl font-bold">Convites enviados</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Acompanhe os convites para jogadores enviados em nome da sua equipe.
        </p>
      </div>

      <div className="mb-6 flex gap-1 rounded-lg border border-border bg-card p-1">
        {tabs.map((t) => (
          <button
            key={t.key}
            type="button"
            onClick={() => setActive(t.key)}
            className={cn(
              "flex-1 rounded-md px-3 py-2 text-sm font-medium transition-colors",
              active === t.key
                ? "bg-primary text-primary-foreground shadow-sm"
                : "text-muted-foreground hover:bg-accent hover:text-foreground",
            )}
          >
            {t.label}
            <span
              className={cn(
                "ml-2 inline-flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 text-[11px] font-semibold",
                active === t.key
                  ? "bg-primary-foreground/20 text-primary-foreground"
                  : "bg-muted text-muted-foreground",
              )}
            >
              {counts[t.key]}
            </span>
          </button>
        ))}
      </div>

      {error ? (
        <p className="mb-4 text-sm text-destructive">{error}</p>
      ) : isLoading ? (
        <div
          className="flex min-h-[220px] flex-col items-center justify-center gap-3 rounded-xl border border-border bg-card/50"
          role="status"
          aria-live="polite"
        >
          <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" aria-hidden />
          <p className="text-sm text-muted-foreground">Carregando convites...</p>
        </div>
      ) : (
        <div className="overflow-hidden rounded-xl border border-border bg-card">
          {filtered.length === 0 ? (
            <div className="p-12">
              <div className="rounded-xl border border-dashed border-border bg-card/50 p-12 text-center">
                <Inbox className="mx-auto h-10 w-10 text-muted-foreground" />
                <h3 className="mt-3 font-display text-lg font-semibold">
                  Nenhum convite {statusLabel[active]}
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  Nada por aqui no momento. Volte mais tarde.
                </p>
              </div>
            </div>
          ) : (
            <ul className="divide-y divide-border">
              {filtered.map((inv) => (
                <CoachSentInviteRow key={inv.id} invite={inv} />
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}

function CoachSentInviteRow({ invite }: { invite: Invite }) {
  const name = invite.player.user.name;
  const isPending = invite.status === "PENDING";

  return (
    <li className="flex items-center gap-3 px-4 py-3 text-sm transition-colors hover:bg-accent/40">
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent text-xs font-semibold">
        {initials(name)}
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <span className="truncate font-medium">{name}</span>
          <FutsalPositionBadge value={String(invite.player.position)} />
        </div>
        <div className="mt-0.5 inline-flex items-center gap-1.5 text-[11px] text-muted-foreground">
          <Calendar className="h-3 w-3 shrink-0" aria-hidden />
          {formatMatchDate(invite.createdAt)}
        </div>
      </div>
      <div className="flex shrink-0 items-center gap-2">
        {isPending && (
          <Button
            type="button"
            size="sm"
            variant="outline"
            disabled
            className="border-destructive/40 text-destructive"
            title="Cancelamento de convite ainda não disponível na API."
            aria-label="Cancelar convite indisponível, API em desenvolvimento"
          >
            <X className="mr-1 h-4 w-4" aria-hidden />
            Cancelar
          </Button>
        )}
        <InvitationBadge status={invite.status} />
      </div>
    </li>
  );
}
