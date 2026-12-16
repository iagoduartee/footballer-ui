import { useCallback, useState } from "react";
import { Link } from "react-router-dom";
import { useQueryClient } from "@tanstack/react-query";
import { ArrowRight, Calendar, Target, Trophy, Star, TrendingUp } from "lucide-react";
import { InvitationCard } from "@/components/InvitationCard";
import { formatStoredPositionLabel } from "@/components/PositionBadge";
import { MatchHistoryTable } from "@/components/MatchHistoryTable";
import { RatingBadge } from "@/components/RatingBadge";
import { normalizeApiError } from "@/core/api/errors";
import { entityPaths } from "@/shared/navigation/entity-paths";
import { FeedbackBox } from "@/shared/components/FeedbackBox";
import { DashboardShell } from "@/modules/dashboard/DashboardShell";
import { PlayerRatingEvolutionChart } from "@/modules/dashboard/player/components/player-rating-evolution-chart";
import { useDashboardHome } from "@/modules/dashboard/hooks/useDashboardHome";
import { invitationKeys } from "@/modules/invitation/queries/invitation.keys";
import {
  acceptTeamInvitation,
  declineTeamInvitation,
  type Invite,
} from "@/modules/invitation/services/invitations.service";
import type { InvitationFeedback } from "@/modules/invitation/hooks/useInvitations";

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
  const queryClient = useQueryClient();
  const { data, isLoading, error, refetch } = useDashboardHome();
  const [actionLoadingId, setActionLoadingId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<InvitationFeedback | null>(null);
  const currentPlayer = data?.player;
  const currentTeam = data?.team;
  const recentMatches = data?.recentMatches ?? [];
  const pending = data?.pendingInvites ?? [];
  const statsLast5 = data?.statsLast5Matches;

  const handleInvitationAction = useCallback(
    async (
      invitationId: string,
      action: "accept" | "decline",
      invite: Invite | undefined,
    ) => {
      setActionLoadingId(invitationId);
      try {
        if (action === "accept") {
          await acceptTeamInvitation(invitationId);
          setFeedback({
            variant: "success",
            title: "Convite aceito",
            description: invite?.team.name
              ? `Você aceitou o convite de ${invite.team.name}.`
              : "Você aceitou o convite.",
          });
        } else {
          await declineTeamInvitation(invitationId);
          setFeedback({
            variant: "success",
            title: "Convite recusado",
            description: invite?.team.name
              ? `Você recusou o convite de ${invite.team.name}.`
              : "Você recusou o convite.",
          });
        }
        void queryClient.invalidateQueries({ queryKey: invitationKeys.pendingCount() });
        await refetch();
      } catch (err) {
        const apiErr = normalizeApiError(err);
        setFeedback({
          variant: "error",
          title:
            action === "accept"
              ? "Não foi possível aceitar o convite"
              : "Não foi possível recusar o convite",
          description: apiErr.message,
        });
      } finally {
        setActionLoadingId(null);
      }
    },
    [queryClient, refetch],
  );

  const last5 = recentMatches.slice(0, 5);
  const avgRating =
    statsLast5 && statsLast5.averageSystemRating > 0 ? statsLast5.averageSystemRating : null;
  const goals =
    statsLast5?.goals ?? last5.reduce((sum, match) => sum + match.goals, 0);
  const assists =
    statsLast5?.assists ?? last5.reduce((sum, match) => sum + match.assists, 0);
  const bestRating =
    last5.length > 0
      ? last5.reduce<number | null>((peak, match) => {
          if (match.rating <= 0) return peak;
          return peak == null ? match.rating : Math.max(peak, match.rating);
        }, null)
      : null;
  const form =
    last5.length > 0
      ? last5
          .map((m) => m.result)
          .reverse()
          .join("-")
      : "Sem partidas";

  if (isLoading) {
    return (
      <DashboardShell>
        <div className="rounded-xl border border-border bg-card p-6 text-sm text-muted-foreground">
          Carregando dashboard...
        </div>
      </DashboardShell>
    );
  }

  if (error || !currentPlayer) {
    return (
      <DashboardShell>
        <div className="rounded-xl border border-destructive/30 bg-destructive/5 p-6 text-sm text-destructive">
          {error ?? "Não foi possível carregar o dashboard."}
        </div>
      </DashboardShell>
    );
  }

  return (
    <DashboardShell>
      {feedback && (
        <div className="mb-4">
          <FeedbackBox
            variant={feedback.variant}
            title={feedback.title}
            description={feedback.description}
            onDismiss={() => setFeedback(null)}
          />
        </div>
      )}

      <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
        <div className="min-w-0 flex-1">
          <p className="text-xs uppercase tracking-widest text-muted-foreground">Painel</p>
          <h1 className="font-display text-2xl font-bold sm:text-3xl">
            <span className="break-words">{currentPlayer.user.name}</span>
            <span className="mt-1 block text-sm font-medium text-muted-foreground sm:mt-0 sm:ml-2 sm:inline">
              · {formatStoredPositionLabel(currentPlayer.position) || "Posição não informada"} · {currentTeam?.name ?? "Sem time"}
            </span>
          </h1>
        </div>
        <div className="flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-1.5 text-xs">
          <span className="text-muted-foreground">Forma (L5)</span>
          <span className="font-mono font-bold tracking-wider">{form}</span>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <section className="space-y-5 lg:col-span-2">
          <div>
            <div className="mb-2 flex items-center justify-between">
              <h2 className="font-display text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                Resumo de Desempenho · Últimos 5
              </h2>
            </div>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              <PerfStat
                label="Nota Média"
                value={avgRating != null ? <RatingBadge rating={avgRating} /> : "-"}
                icon={Star}
              />
              <PerfStat label="Gols" value={goals} icon={Target} />
              <PerfStat label="Assistências" value={assists} icon={Trophy} />
              <PerfStat
                label="Melhor Nota"
                value={bestRating != null ? <RatingBadge rating={bestRating} /> : "-"}
                icon={TrendingUp}
                hint="Pico nos últimos 5"
              />
            </div>
          </div>

          <PlayerRatingEvolutionChart matches={recentMatches} />

          <div>
            <div className="mb-2 flex items-center justify-between">
              <h2 className="font-display text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                Partidas Recentes
              </h2>
              <Link
                to="/profile"
                className="inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline"
              >
                Histórico completo <ArrowRight className="h-3 w-3" />
              </Link>
            </div>
            <MatchHistoryTable
              matches={recentMatches.slice(0, 6)}
              showCompetition
              getMatchHref={(match) => entityPaths.match(match.id)}
            />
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
          <div className="space-y-3">
            {pending.length === 0 ? (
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
                    void handleInvitationAction(id, "accept", inv);
                  }}
                  onReject={(id) => {
                    void handleInvitationAction(id, "decline", inv);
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
