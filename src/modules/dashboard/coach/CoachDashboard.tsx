import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { APP_ROUTE_PATHS } from "@/core/auth/role-config";
import {
  Send,
  ClipboardCheck,
  Calendar,
  Mail,
  ArrowRight,
  Loader2,
  Shield,
  Sparkles,
} from "lucide-react";
import { useAuth } from "@/core/auth/AuthContext";
import { ApiError } from "@/core/api/errors";
import { Button } from "@/shared/components/ui/button";
import { Textarea } from "@/shared/components/ui/textarea";
import { FeedbackBox, type FeedbackVariant } from "@/shared/components/FeedbackBox";
import { FutsalPositionBadge, InvitationBadge } from "@/components/PositionBadge";
import { PlayerSearchResults } from "@/components/PlayerSearchResults";
import { CoachOnboardingModal } from "@/modules/dashboard/coach/CoachOnboardingModal";
import { useCreateCoachTeamMutation } from "@/modules/dashboard/coach/queries/useCreateCoachTeamMutation";
import type { CreateCoachTeamSetupInput } from "@/modules/dashboard/coach/types/coach-team-setup.types";
import { DashboardShell } from "@/modules/dashboard/DashboardShell";
import { useCoachDashboardHome } from "@/modules/dashboard/hooks/useCoachDashboardHome";
import { createCoachTeamInvitation } from "@/modules/dashboard/services/coach-team-invitations.service";
import {
  searchPlayerProfiles,
  type PlayerProfileSearchApiItem,
} from "@/modules/discover/services/discover-player-search.service";
import { entityPaths } from "@/shared/navigation/entity-paths";
import { formatMatchDate } from "@/shared/utils";

function formatMatchStatusLabel(status: string): string {
  const normalized = status.trim().toUpperCase().replace(/\s+/g, "_");
  if (normalized === "FINISHED") return "Finalizada";
  if (normalized === "SCHEDULED") return "Agendada";
  if (normalized === "LIVE" || normalized === "IN_PROGRESS") return "Ao vivo";
  if (normalized === "POSTPONED") return "Adiada";
  return status;
}

function SectionHeader({
  icon: Icon,
  title,
  count,
  action,
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  count?: number;
  action?: React.ReactNode;
}) {
  return (
    <div className="mb-2 flex items-center gap-2">
      <Icon className="h-4 w-4 text-primary" />
      <h2 className="font-display text-sm font-semibold uppercase tracking-wider text-muted-foreground">
        {title}
      </h2>
      {count !== undefined && (
        <span className="rounded-full bg-accent px-2 py-0.5 text-[10px] font-semibold text-foreground">
          {count}
        </span>
      )}
      {action && <div className="ml-auto">{action}</div>}
    </div>
  );
}

export function CoachDashboard() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { data, isLoading, error, refetch } = useCoachDashboardHome();
  const createTeamMutation = useCreateCoachTeamMutation();
  const [onboardingOpen, setOnboardingOpen] = useState(false);
  const [onboardingDismissed, setOnboardingDismissed] = useState(false);
  const [playerInput, setPlayerInput] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [searchFocused, setSearchFocused] = useState(false);
  const [selectedPlayer, setSelectedPlayer] = useState<PlayerProfileSearchApiItem | null>(null);
  const [searchResults, setSearchResults] = useState<PlayerProfileSearchApiItem[]>([]);
  const [searchLoading, setSearchLoading] = useState(false);
  const [searchError, setSearchError] = useState<string | null>(null);
  const [message, setMessage] = useState("");
  const [feedback, setFeedback] = useState<{
    variant: FeedbackVariant;
    title: string;
    description?: string;
  } | null>(null);
  const [isSubmittingInvite, setIsSubmittingInvite] = useState(false);

  const hasTeam = Boolean(data?.team);
  const coachName = data?.coach.user.name ?? user?.name ?? "Técnico";
  const teamName = data?.team?.name ?? "Meu clube";
  const apiPendingInvites = data?.team?.pendingInvites ?? [];

  const handleCreateTeam = async (input: CreateCoachTeamSetupInput) => {
    await createTeamMutation.mutateAsync(input);
    await refetch();
  };

  useEffect(() => {
    if (!isLoading && !hasTeam && !error && !onboardingDismissed) {
      setOnboardingOpen(true);
    }
  }, [isLoading, hasTeam, error, onboardingDismissed]);

  useEffect(() => {
    if (hasTeam) {
      setOnboardingOpen(false);
    }
  }, [hasTeam]);

  const handleOnboardingOpenChange = (open: boolean) => {
    setOnboardingOpen(open);
    if (!open) {
      setOnboardingDismissed(true);
    }
  };
  const matchEvaluations = useMemo(
    () => data?.matchEvaluations ?? [],
    [data?.matchEvaluations],
  );
  const pendingEvals = matchEvaluations.filter((evaluation) => !evaluation.isSubmitted);
  const pendingInvitesCount = apiPendingInvites.length;
  const recentInvites = useMemo(() => apiPendingInvites.slice(0, 3), [apiPendingInvites]);

  const trimmedPlayerInput = playerInput.trim();
  const isDebouncing = trimmedPlayerInput !== debouncedQuery;

  useEffect(() => {
    const id = window.setTimeout(() => {
      setDebouncedQuery(playerInput.trim());
    }, 300);
    return () => window.clearTimeout(id);
  }, [playerInput]);

  useEffect(() => {
    if (!searchFocused) {
      return undefined;
    }

    const q = debouncedQuery;
    if (q.length < 1) {
      setSearchResults([]);
      setSearchError(null);
      setSearchLoading(false);
      return undefined;
    }
    if (q.length > 100) {
      setSearchResults([]);
      setSearchError("Use no maximo 100 caracteres na busca.");
      setSearchLoading(false);
      return undefined;
    }

    const ac = new AbortController();
    setSearchLoading(true);
    setSearchError(null);

    searchPlayerProfiles(q, ac.signal)
      .then((rows) => {
        if (ac.signal.aborted) return;
        setSearchResults(rows);
      })
      .catch((err: unknown) => {
        if (ac.signal.aborted) return;
        const msg =
          err instanceof ApiError
            ? err.message
            : "Não foi possível buscar jogadores. Tente novamente.";
        setSearchError(msg);
        setSearchResults([]);
      })
      .finally(() => {
        if (!ac.signal.aborted) {
          setSearchLoading(false);
        }
      });

    return () => ac.abort();
  }, [debouncedQuery, searchFocused]);

  if (isLoading) {
    return (
      <DashboardShell>
        <div className="flex min-h-[220px] flex-col items-center justify-center gap-3 rounded-xl border border-border bg-card/50">
          <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" aria-hidden />
          <p className="text-sm text-muted-foreground">Carregando dashboard...</p>
        </div>
      </DashboardShell>
    );
  }

  if (error) {
    return (
      <DashboardShell>
        <div className="rounded-xl border border-destructive/30 bg-destructive/5 p-6 text-sm text-destructive">
          {error}
        </div>
      </DashboardShell>
    );
  }

  if (!hasTeam) {
    return (
      <>
        <DashboardShell>
          <div className="mx-auto max-w-3xl">
            <div className="relative overflow-hidden rounded-2xl border border-border bg-card p-8 sm:p-10">
              <div className="pointer-events-none absolute inset-0">
                <div className="absolute -left-16 -top-16 h-56 w-56 rounded-full bg-primary/20 blur-3xl" />
                <div className="absolute -right-12 bottom-0 h-48 w-48 rounded-full bg-emerald-500/15 blur-3xl" />
                <div className="pitch-stripes absolute inset-x-0 top-0 h-1.5 opacity-60" />
              </div>
              <div className="relative">
                <div className="flex h-14 w-14 items-center justify-center rounded-xl border border-primary/30 bg-gradient-to-br from-primary/30 to-emerald-600/20 shadow-[0_0_30px_-6px_hsl(var(--primary)/0.6)]">
                  <Shield className="h-7 w-7 text-primary" aria-hidden />
                </div>
                <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.2em] text-primary">
                  Dashboard do técnico
                </p>
                <h1 className="mt-2 font-display text-3xl font-bold leading-tight sm:text-4xl">
                  Você precisa de um clube antes de entrar em campo.
                </h1>
                <p className="mt-3 max-w-lg text-sm text-muted-foreground">
                  Campeonatos, convites de jogadores e avaliações de partida começam pelo seu
                  clube. Crie o seu em menos de um minuto e comece a gerenciar o elenco.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Button
                    type="button"
                    size="lg"
                    className="h-12 px-6 text-base font-semibold"
                    onClick={() => setOnboardingOpen(true)}
                  >
                    <Sparkles className="mr-2 h-4 w-4" aria-hidden />
                    Criar clube
                  </Button>
                  <Button
                    type="button"
                    size="lg"
                    variant="outline"
                    className="h-12 px-6"
                    onClick={() => setOnboardingOpen(true)}
                  >
                    Saiba mais
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </DashboardShell>
        <CoachOnboardingModal
          open={onboardingOpen}
          onOpenChange={handleOnboardingOpenChange}
          onCreateTeam={handleCreateTeam}
          isSubmitting={createTeamMutation.isPending}
        />
      </>
    );
  }

  const handleInvite = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedPlayer) {
      setFeedback({
        variant: "warning",
        title: "Selecione um jogador",
        description: "Escolha um jogador na lista de busca antes de enviar o convite.",
      });
      return;
    }

    const displayName = selectedPlayer.player.user.name;
    setIsSubmittingInvite(true);
    try {
      await createCoachTeamInvitation({
        playerProfileId: selectedPlayer.player.id,
        message: message.trim(),
      });
      setFeedback({
        variant: "success",
        title: `Convite enviado para ${displayName}`,
        description: message.trim() ? "Com mensagem personalizada." : "Sem mensagem personalizada.",
      });
      setPlayerInput("");
      setDebouncedQuery("");
      setSelectedPlayer(null);
      setMessage("");
      try {
        await refetch();
      } catch {
        /* lista de convites pode ficar desatualizada */
      }
    } catch (err: unknown) {
      const msg =
        err instanceof ApiError
          ? err.message
          : "Não foi possível enviar o convite. Tente novamente.";
      setFeedback({
        variant: "error",
        title: "Falha ao enviar convite",
        description: msg,
      });
    } finally {
      setIsSubmittingInvite(false);
    }
  };

  const handleSelectPlayer = (item: PlayerProfileSearchApiItem) => {
    setSelectedPlayer(item);
    setPlayerInput(item.player.user.name);
    setSearchFocused(false);
  };

  return (
    <DashboardShell>
      <CoachOnboardingModal
        open={onboardingOpen}
        onOpenChange={handleOnboardingOpenChange}
        onCreateTeam={handleCreateTeam}
        isSubmitting={createTeamMutation.isPending}
      />
      <div className="mb-6">
        <div>
          <p className="text-xs uppercase tracking-widest text-muted-foreground">Painel do técnico</p>
          <h1 className="font-display text-3xl font-bold">
            {coachName} — {teamName}
          </h1>
          <div className="mt-2 flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-1.5 text-xs">
              <span className="text-muted-foreground">Convites</span>
              <span className="font-mono font-bold tracking-wider">
                {pendingInvitesCount} pendentes
              </span>
            </div>
          </div>
        </div>
      </div>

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

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <section className="space-y-6 lg:col-span-2">
          <div>
            <SectionHeader
              icon={ClipboardCheck}
              title="Partidas para avaliar"
              count={pendingEvals.length}
            />
            <div className="overflow-hidden rounded-xl border border-border bg-card">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-muted/50 text-xs uppercase tracking-wider text-muted-foreground">
                    <tr>
                      <th className="px-3 py-2.5 text-left font-medium">Partida</th>
                      <th className="hidden px-3 py-2.5 text-left font-medium md:table-cell">
                        Status
                      </th>
                      <th className="px-3 py-2.5 text-left font-medium">Data</th>
                      <th className="px-3 py-2.5 text-left font-medium">Avaliação</th>
                      <th className="px-3 py-2.5 text-right font-medium">Ação</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {matchEvaluations.length === 0 ? (
                      <tr>
                        <td
                          colSpan={5}
                          className="px-3 py-8 text-center text-sm text-muted-foreground"
                        >
                          Nenhuma partida para avaliar no momento.
                        </td>
                      </tr>
                    ) : (
                      matchEvaluations.map((evaluation) => {
                        const matchHref = entityPaths.match(evaluation.matchId);

                        return (
                          <tr
                            key={evaluation.id}
                            className="cursor-pointer transition-colors hover:bg-accent/40"
                            onClick={() => {
                              void navigate(matchHref);
                            }}
                            onKeyDown={(event) => {
                              if (event.key === "Enter" || event.key === " ") {
                                event.preventDefault();
                                void navigate(matchHref);
                              }
                            }}
                            tabIndex={0}
                            role="link"
                          >
                            <td className="px-3 py-2.5 font-medium">
                              {evaluation.teamA}{" "}
                              <span className="text-muted-foreground">vs</span> {evaluation.teamB}
                            </td>
                            <td className="hidden px-3 py-2.5 text-xs text-muted-foreground md:table-cell">
                              {formatMatchStatusLabel(evaluation.matchStatus)}
                            </td>
                            <td className="px-3 py-2.5 font-mono text-xs text-muted-foreground">
                              {formatMatchDate(evaluation.date)}
                            </td>
                            <td className="px-3 py-2.5">
                              <span
                                className={
                                  evaluation.isSubmitted
                                    ? "inline-flex items-center rounded-md bg-primary/15 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-primary"
                                    : "inline-flex items-center rounded-md bg-yellow-500/15 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-yellow-500"
                                }
                              >
                                {evaluation.isSubmitted ? "Avaliada" : "Pendente"}
                              </span>
                            </td>
                            <td className="px-3 py-2.5 text-right">
                              {evaluation.isSubmitted ? (
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={(event) => {
                                    event.stopPropagation();
                                    void navigate(
                                      `${APP_ROUTE_PATHS.evaluations}/${evaluation.id}`,
                                    );
                                  }}
                                >
                                  Ver
                                </Button>
                              ) : (
                                <Button
                                  size="sm"
                                  onClick={(event) => {
                                    event.stopPropagation();
                                    void navigate(
                                      `${APP_ROUTE_PATHS.evaluations}/${evaluation.id}`,
                                    );
                                  }}
                                >
                                  Avaliar
                                </Button>
                              )}
                            </td>
                          </tr>
                        );
                      })
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>

        <aside className="space-y-6">
          <div>
            <SectionHeader icon={Send} title="Convidar jogador" />
            <form
              onSubmit={handleInvite}
              className="space-y-3 rounded-xl border border-border bg-card p-4"
            >
              <div className="relative">
                <label className="mb-1.5 block text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
                  Jogador
                </label>
                <input
                  type="text"
                  value={playerInput}
                  onChange={(e) => {
                    setPlayerInput(e.target.value);
                    setSelectedPlayer(null);
                    setSearchFocused(true);
                  }}
                  onFocus={() => setSearchFocused(true)}
                  onBlur={() => {
                    window.setTimeout(() => setSearchFocused(false), 150);
                  }}
                  placeholder="Buscar por nome..."
                  autoComplete="off"
                  className="h-9 w-full rounded-md border border-border bg-background px-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                />
                {searchFocused && trimmedPlayerInput.length > 0 && (
                  <PlayerSearchResults
                    query={trimmedPlayerInput}
                    results={searchResults}
                    onSelect={handleSelectPlayer}
                    isLoading={isDebouncing || searchLoading}
                    errorMessage={searchError}
                  />
                )}
                {selectedPlayer && !searchFocused && (
                  <div className="mt-1.5 flex items-center gap-2 text-[11px] text-muted-foreground">
                    <span className="inline-flex h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    <span>
                      Selecionado:{" "}
                      <span className="font-medium text-foreground">
                        {selectedPlayer.player.user.name}
                      </span>
                      {" · "}
                      {selectedPlayer.team?.name ?? "Sem clube"}
                    </span>
                  </div>
                )}
              </div>
              <div>
                <label className="mb-1.5 block text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
                  Mensagem <span className="text-muted-foreground/60">(opcional)</span>
                </label>
                <Textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Escreva uma mensagem para o jogador..."
                  className="min-h-[80px] resize-none"
                />
              </div>
              <Button type="submit" className="w-full" disabled={isSubmittingInvite}>
                {isSubmittingInvite ? (
                  <>
                    <Loader2 className="mr-1 h-4 w-4 animate-spin" aria-hidden />
                    Enviando...
                  </>
                ) : (
                  <>
                    <Send className="mr-1 h-4 w-4" aria-hidden />
                    Enviar convite
                  </>
                )}
              </Button>
            </form>
          </div>

          <div>
            <SectionHeader
              icon={Mail}
              title="Convites recentes"
              count={recentInvites.length}
              action={
                <Link
                  to="/invitations"
                  className="inline-flex items-center gap-1 text-[11px] font-medium text-primary hover:underline"
                >
                  Ver todos <ArrowRight className="h-3 w-3" />
                </Link>
              }
            />
            <div className="overflow-hidden rounded-xl border border-border bg-card">
              {recentInvites.length === 0 ? (
                <div className="p-4 text-center text-xs text-muted-foreground">
                  Sem convites pendentes.
                </div>
              ) : (
                <ul className="divide-y divide-border">
                  {recentInvites.map((invite) => {
                    const position =
                      invite.playerPosition?.trim() || invite.position?.trim() || "N/A";
                    return (
                      <li
                        key={invite.id}
                        className="flex items-center gap-3 px-3 py-2.5 text-sm transition-colors hover:bg-accent/40"
                      >
                        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent text-[11px] font-semibold">
                          {invite.playerName
                            .split(" ")
                            .map((part) => part[0])
                            .slice(0, 2)
                            .join("")}
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-2">
                            <span className="truncate font-medium">{invite.playerName}</span>
                            <FutsalPositionBadge value={position} />
                          </div>
                          <div className="mt-0.5 inline-flex items-center gap-1.5 text-[11px] text-muted-foreground">
                            <Calendar className="h-3 w-3" />
                            {formatMatchDate(invite.createdAt)}
                          </div>
                        </div>
                        <InvitationBadge status={invite.status} />
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          </div>
        </aside>
      </div>
    </DashboardShell>
  );
}
