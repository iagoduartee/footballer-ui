import { Inbox, Loader2 } from "lucide-react";
import type { InviteStatus } from "@/shared/types";
import { useAuth } from "@/core/auth/AuthContext";
import { FeedbackBox } from "@/shared/components/FeedbackBox";
import { InvitationCard } from "@/components/InvitationCard";
import { cn } from "@/shared/utils";
import { useInvitations } from "@/modules/invitation/hooks/useInvitations";
import { CoachTeamInvitationsView } from "@/modules/invitation/pages/CoachTeamInvitationsView";

const tabs: { key: InviteStatus; label: string }[] = [
  { key: "PENDING", label: "Pendentes" },
  { key: "ACCEPTED", label: "Aceitos" },
  { key: "REJECTED", label: "Recusados" },
];

export function InvitationsPage() {
  const { role } = useAuth();

  if (role === "coach") {
    return <CoachTeamInvitationsView />;
  }

  return <PlayerInvitationsPage />;
}

function PlayerInvitationsPage() {
  const {
    active,
    setActive,
    counts,
    filtered,
    isLoading,
    error,
    acceptInvitation,
    declineInvitation,
    actionLoadingId,
    feedback,
    clearFeedback,
  } = useInvitations();
  const statusLabel: Record<InviteStatus, string> = {
    PENDING: "pendente",
    ACCEPTED: "aceito",
    REJECTED: "recusado",
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6 lg:px-8">
      <div className="mb-6">
        <p className="text-xs uppercase tracking-widest text-muted-foreground">Convites</p>
        <h1 className="font-display text-3xl font-bold">Convites para Times</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Revise ofertas de clubes e tecnicos em diferentes ligas.
        </p>
      </div>

      {feedback && (
        <div className="mb-4">
          <FeedbackBox
            variant={feedback.variant}
            title={feedback.title}
            description={feedback.description}
            onDismiss={clearFeedback}
          />
        </div>
      )}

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
        <div className="space-y-3">
          {filtered.length === 0 ? (
            <div className="rounded-xl border border-dashed border-border bg-card/50 p-12 text-center">
              <Inbox className="mx-auto h-10 w-10 text-muted-foreground" />
              <h3 className="mt-3 font-display text-lg font-semibold">
                Nenhum convite {statusLabel[active]}
              </h3>
              <p className="mt-1 text-sm text-muted-foreground">
                Nada por aqui no momento. Volte mais tarde.
              </p>
            </div>
          ) : (
            filtered.map((inv) => (
              <InvitationCard
                key={inv.id}
                invitation={inv}
                actionsBusy={actionLoadingId === inv.id}
                onAccept={(id) => {
                  void acceptInvitation(id);
                }}
                onReject={(id) => {
                  void declineInvitation(id);
                }}
              />
            ))
          )}
        </div>
      )}
    </div>
  );
}
