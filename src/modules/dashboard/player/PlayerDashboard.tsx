import { Link } from "react-router-dom";
import { ArrowRight, Calendar, Target, Trophy, Star, Loader2 } from "lucide-react";
import { InvitationCard } from "@/components/InvitationCard";
import { FeedbackBox } from "@/shared/components/FeedbackBox";
import { MatchHistoryTable } from "@/components/MatchHistoryTable";
import { RatingBadge } from "@/components/RatingBadge";
import { DashboardShell } from "@/modules/dashboard/DashboardShell";
import { useDashboardHome } from "@/modules/dashboard/hooks/useDashboardHome";
import { useInvitations } from "@/modules/invitation/hooks/useInvitations";

function PerfStat({
  label,
  value,
  icon: Icon,
  hint,
}: {
  label: string;
  value: React.ReactNode;
  icon: React.ComponentType<{ className?: string }>;
  hint?: string;
}) {
  return (
    <div className="flex items-center gap-3 rounded-lg border border-border bg-card px-3 py-2.5">
      <div className="flex h-9 w-9 items-center justify-center rounded-md bg-primary/15 text-primary">
        <Icon className="h-4 w-4" />
      </div>
      <div className="min-w-0">
        <div className="text-[10px] uppercase tracking-widest text-muted-foreground">{label}</div>
        <div className="font-display text-lg font-bold leading-none">{value}</div>
        {hint && <div className="mt-0.5 text-[10px] text-muted-foreground">{hint}</div>}
      </div>
    </div>
  );
}

export function PlayerDashboard() {
  const { data, isLoading, error } = useDashboardHome();
  const currentPlayer = data?.player;
  const currentTeam = data?.team;
  const recentMatches = data?.recentMatches ?? [];

  const {
    invites,
    isLoading: invitesLoading,
    error: invitesError,
    acceptInvitation,
    declineInvitation,
    actionLoadingId,
    feedback,
    clearFeedback,
  } = useInvitations();

  const pending = invites.filter((i) => i.status === "PENDING");

  const last5 = recentMatches.slice(0, 5);
  const avgRating = (last5.reduce((s, m) => s + m.rating, 0) / last5.length).toFixed(1);
  const goals = last5.reduce((s, m) => s + m.goals, 0);
  const assists = last5.reduce((s, m) => s + m.assists, 0);
  const form = last5
    .map((m) => m.result)
    .reverse()
    .join("-");

  if (isLoading) {
    return (
      <DashboardShell>
        <div className="rounded-xl border border-border bg-card p-6 text-sm text-muted-foreground">
          Carregando dashboard...
        </div>
      </DashboardShell>
    );
  }

  if (error || !currentPlayer || !currentTeam) {
    return (
      <DashboardShell>
        <div className="rounded-xl border border-destructive/30 bg-destructive/5 p-6 text-sm text-destructive">
          {error ?? "Nao foi possivel carregar o dashboard."}
        </div>
      </DashboardShell>
    );
  }

  return (
    <DashboardShell>
      <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-widest text-muted-foreground">Dashboard</p>
          <h1 className="font-display text-3xl font-bold">
            {currentPlayer.user.name}
            <span className="ml-2 text-sm font-medium text-muted-foreground">
              · {currentPlayer.position} · {currentTeam.name}
            </span>
          </h1>
        </div>
        <div className="flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-1.5 text-xs">
          <span className="text-muted-foreground">Forma (L5)</span>
          <span className="font-mono font-bold tracking-wider">{form}</span>
        </div>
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

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <section className="space-y-5 lg:col-span-2">
          <div>
            <div className="mb-2 flex items-center justify-between">
              <h2 className="font-display text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                Resumo de Desempenho · Ultimos 5
              </h2>
            </div>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              <PerfStat
                label="Nota Media"
                value={<RatingBadge rating={Number(avgRating)} />}
                icon={Star}
              />
              <PerfStat label="Gols" value={goals} icon={Target} />
              <PerfStat label="Assistencias" value={assists} icon={Trophy} />
              <PerfStat
                label="Partidas"
                value={last5.length}
                icon={Calendar}
                hint="Ultimas 5 jogadas"
              />
            </div>
          </div>

          <div>
            <div className="mb-2 flex items-center justify-between">
              <h2 className="font-display text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                Partidas Recentes
              </h2>
              <Link
                to="/profile"
                className="inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline"
              >
                Historico completo <ArrowRight className="h-3 w-3" />
              </Link>
            </div>
            <MatchHistoryTable matches={recentMatches.slice(0, 6)} showCompetition />
          </div>
        </section>

        <aside>
          <div className="mb-2 flex items-center justify-between">
            <h2 className="font-display text-sm font-semibold uppercase tracking-wider text-muted-foreground">
              Convites Pendentes
            </h2>
            <Link
              to="/invitations"
              className="inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline"
            >
              Todos <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
          {invitesError && <p className="mb-2 text-xs text-destructive">{invitesError}</p>}
          <div className="space-y-3">
            {invitesLoading ? (
              <div className="flex min-h-[120px] flex-col items-center justify-center gap-2 rounded-xl border border-border bg-card/50 py-6">
                <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" aria-hidden />
                <p className="text-xs text-muted-foreground">Carregando convites...</p>
              </div>
            ) : pending.length === 0 ? (
              <div className="rounded-xl border border-dashed border-border bg-card/50 p-6 text-center">
                <Calendar className="mx-auto h-6 w-6 text-muted-foreground" />
                <p className="mt-2 text-sm text-muted-foreground">Sem convites pendentes.</p>
              </div>
            ) : (
              pending.slice(0, 3).map((inv) => (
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
        </aside>
      </div>
    </DashboardShell>
  );
}
