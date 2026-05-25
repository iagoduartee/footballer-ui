import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Send, ClipboardCheck, Calendar, Mail, ArrowRight, Loader2 } from "lucide-react";
import { useAuth } from "@/core/auth/AuthContext";
import { ApiError } from "@/core/api/errors";
import { Button } from "@/shared/components/ui/button";
import { Textarea } from "@/shared/components/ui/textarea";
import { FeedbackBox, type FeedbackVariant } from "@/shared/components/FeedbackBox";
import { FutsalPositionBadge, InvitationBadge } from "@/components/PositionBadge";
import { PlayerSearchResults } from "@/components/PlayerSearchResults";
import { DashboardShell } from "@/modules/dashboard/DashboardShell";
import { useCoachDashboardHome } from "@/modules/dashboard/hooks/useCoachDashboardHome";
import { createCoachTeamInvitation } from "@/modules/dashboard/services/coach-team-invitations.service";
import {
  searchPlayerProfiles,
  type PlayerProfileSearchApiItem,
} from "@/modules/player/services/player-profile-search.service";
import { formatMatchDate } from "@/shared/utils";
import type { InviteStatus } from "@/shared/types";

type SentInvitation = {
  id: string;
  playerName: string;
  position: string;
  status: InviteStatus;
  date: string;
};

type EvaluationMatch = {
  id: string;
  teamA: string;
  teamB: string;
  competition: string;
  date: string;
  status: "PENDING_EVALUATION" | "EVALUATED";
};

const currentTeam = {
  name: "ACESA Futsal",
  membersCount: 16,
};

const initialSent: SentInvitation[] = [
  {
    id: "si-1",
    playerName: "Lucas Moreira",
    position: "Fixo",
    status: "PENDING",
    date: "2026-05-05",
  },
  {
    id: "si-2",
    playerName: "Rafael Costa",
    position: "Ala Direita",
    status: "ACCEPTED",
    date: "2026-05-02",
  },
  {
    id: "si-3",
    playerName: "Joao Pedro",
    position: "Pivo",
    status: "PENDING",
    date: "2026-05-01",
  },
];

const initialEval: EvaluationMatch[] = [
  {
    id: "ev-1",
    teamA: "ACESA",
    teamB: "Gremio",
    competition: "Copa RS",
    date: "2026-05-03",
    status: "PENDING_EVALUATION",
  },
  {
    id: "ev-2",
    teamA: "ACESA",
    teamB: "Arena Sul",
    competition: "Liga Metropolitana",
    date: "2026-04-27",
    status: "EVALUATED",
  },
];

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
  const { user } = useAuth();
  const { data, isLoading, error, refetch } = useCoachDashboardHome();
  const [sent] = useState<SentInvitation[]>(initialSent);
  const [evals, setEvals] = useState<EvaluationMatch[]>(initialEval);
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

  const coachName = data?.coach.user.name ?? user?.name ?? "Tecnico";
  const teamName = data?.team.name ?? currentTeam.name;
  const apiPendingInvites = data?.team.pendingInvites ?? [];
  const pendingEvals = evals.filter((e) => e.status === "PENDING_EVALUATION");
  const pendingInvitesCount =
    apiPendingInvites.length > 0
      ? apiPendingInvites.length
      : sent.filter((s) => s.status === "PENDING").length;
  const pendingSent = sent.filter((s) => s.status === "PENDING").slice(0, 3);
  const recentInvites: SentInvitation[] =
    apiPendingInvites.length > 0
      ? apiPendingInvites.map((invite) => ({
          id: invite.id,
          playerName: invite.playerName,
          position: invite.playerPosition?.trim() || invite.position?.trim() || "N/A",
          status: invite.status,
          date: invite.createdAt,
        }))
      : pendingSent;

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
            : "Nao foi possivel buscar jogadores. Tente novamente.";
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
          : "Nao foi possivel enviar o convite. Tente novamente.";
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

  const handleEvaluate = (id: string) => {
    setEvals((arr) =>
      arr.map((item) => (item.id === id ? { ...item, status: "EVALUATED" } : item)),
    );
    setFeedback({ variant: "success", title: "Partida marcada como avaliada" });
  };

  return (
    <DashboardShell>
      <div className="mb-6">
        <div>
          <p className="text-xs uppercase tracking-widest text-muted-foreground">Coach Dashboard</p>
          <h1 className="font-display text-3xl font-bold">
            {coachName} — {teamName}
          </h1>
          <div className="mt-2 flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-1.5 text-xs">
              <span className="text-muted-foreground">Squad</span>
              <span className="font-mono font-bold tracking-wider">
                {currentTeam.membersCount} players
              </span>
            </div>
            <div className="flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-1.5 text-xs">
              <span className="text-muted-foreground">Invites</span>
              <span className="font-mono font-bold tracking-wider">
                {pendingInvitesCount} pending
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
                        Competicao
                      </th>
                      <th className="px-3 py-2.5 text-left font-medium">Data</th>
                      <th className="px-3 py-2.5 text-left font-medium">Status</th>
                      <th className="px-3 py-2.5 text-right font-medium">Acao</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {evals.map((e) => (
                      <tr key={e.id} className="transition-colors hover:bg-accent/40">
                        <td className="px-3 py-2.5 font-medium">
                          {e.teamA} <span className="text-muted-foreground">vs</span> {e.teamB}
                        </td>
                        <td className="hidden px-3 py-2.5 text-xs text-muted-foreground md:table-cell">
                          {e.competition}
                        </td>
                        <td className="px-3 py-2.5 font-mono text-xs text-muted-foreground">
                          {formatMatchDate(e.date)}
                        </td>
                        <td className="px-3 py-2.5">
                          <span
                            className={
                              e.status === "EVALUATED"
                                ? "inline-flex items-center rounded-md bg-primary/15 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-primary"
                                : "inline-flex items-center rounded-md bg-yellow-500/15 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-yellow-500"
                            }
                          >
                            {e.status === "EVALUATED" ? "Avaliada" : "Pendente"}
                          </span>
                        </td>
                        <td className="px-3 py-2.5 text-right">
                          <Button
                            size="sm"
                            variant={e.status === "EVALUATED" ? "outline" : "default"}
                            disabled={e.status === "EVALUATED"}
                            onClick={() => handleEvaluate(e.id)}
                          >
                            {e.status === "EVALUATED" ? "Concluida" : "Avaliar"}
                          </Button>
                        </td>
                      </tr>
                    ))}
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
                  {recentInvites.map((s) => (
                    <li
                      key={s.id}
                      className="flex items-center gap-3 px-3 py-2.5 text-sm transition-colors hover:bg-accent/40"
                    >
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent text-[11px] font-semibold">
                        {s.playerName
                          .split(" ")
                          .map((part) => part[0])
                          .slice(0, 2)
                          .join("")}
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          <span className="truncate font-medium">{s.playerName}</span>
                          <FutsalPositionBadge value={s.position} />
                        </div>
                        <div className="mt-0.5 inline-flex items-center gap-1.5 text-[11px] text-muted-foreground">
                          <Calendar className="h-3 w-3" />
                          {formatMatchDate(s.date)}
                        </div>
                      </div>
                      <InvitationBadge status={s.status} />
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </aside>
      </div>
    </DashboardShell>
  );
}
