import { useMemo, type ReactNode } from "react";
import { useNavigate } from "react-router-dom";
import { Calendar, History, ImageIcon, MapPin } from "lucide-react";
import { APP_ROUTE_PATHS } from "@/core/auth/role-config";
import { useCoachDashboardHome } from "@/modules/dashboard/hooks/useCoachDashboardHome";
import type { CoachMatchEvaluation } from "@/modules/dashboard/services/dashboard.service";
import { useTeamMatches } from "@/modules/team/hooks/useTeamMatches";
import type { TeamMatchSummary } from "@/modules/team/services/team-matches.service";
import type { PreMatchPosterData } from "@/modules/team/components/MatchPosterModal";
import { entityPaths } from "@/shared/navigation/entity-paths";
import { Button } from "@/shared/components/ui/button";
import { formatMatchDate } from "@/shared/utils";

type TeamFixturesProps = {
  readonly teamId: string;
  readonly isCoach: boolean;
  readonly onGeneratePoster?: (data: PreMatchPosterData) => void;
};

export function TeamFixtures({ teamId, isCoach, onGeneratePoster }: TeamFixturesProps) {
  const matches = useTeamMatches(teamId);

  if (isCoach) {
    return <CoachTeamFixtures matches={matches} onGeneratePoster={onGeneratePoster} />;
  }

  return <FixturesBody matches={matches} evaluationsByMatchId={new Map()} />;
}

function CoachTeamFixtures({
  matches,
  onGeneratePoster,
}: {
  readonly matches: ReturnType<typeof useTeamMatches>;
  readonly onGeneratePoster?: (data: PreMatchPosterData) => void;
}) {
  const { data, error } = useCoachDashboardHome();
  const evaluationsByMatchId = useMemo(() => {
    const map = new Map<string, CoachMatchEvaluation>();
    for (const evaluation of data?.matchEvaluations ?? []) {
      map.set(evaluation.matchId, evaluation);
    }
    return map;
  }, [data]);

  return (
    <FixturesBody
      matches={matches}
      evaluationsByMatchId={evaluationsByMatchId}
      onGeneratePoster={onGeneratePoster}
      evaluationsError={error}
    />
  );
}

function FixturesBody({
  matches,
  evaluationsByMatchId,
  onGeneratePoster,
  evaluationsError,
}: {
  readonly matches: ReturnType<typeof useTeamMatches>;
  readonly evaluationsByMatchId: ReadonlyMap<string, CoachMatchEvaluation>;
  readonly onGeneratePoster?: (data: PreMatchPosterData) => void;
  readonly evaluationsError?: string | null;
}) {
  const { data, isLoading, error } = matches;

  if (error) {
    return (
      <div className="mb-6 rounded-xl border border-destructive/30 bg-destructive/5 p-4 text-sm text-destructive">
        {error}
      </div>
    );
  }

  return (
    <div className="mb-6 grid gap-4">
      <MatchListCard
        title="Partidas recentes"
        icon={<History className="h-4 w-4 text-primary" aria-hidden />}
        countLabel={isLoading ? "…" : `${data?.recent.length ?? 0} jogos`}
        isLoading={isLoading}
        emptyLabel="Nenhuma partida finalizada ainda."
        matches={data?.recent ?? []}
        evaluationsByMatchId={evaluationsByMatchId}
      />
      <MatchListCard
        title="Próximas partidas"
        icon={<Calendar className="h-4 w-4 text-primary" aria-hidden />}
        countLabel={isLoading ? "…" : `${data?.upcoming.length ?? 0} agendadas`}
        isLoading={isLoading}
        emptyLabel="Nenhuma partida agendada."
        matches={data?.upcoming ?? []}
        evaluationsByMatchId={evaluationsByMatchId}
        onGeneratePoster={onGeneratePoster}
      />
      {evaluationsError ? <p className="text-sm text-destructive">{evaluationsError}</p> : null}
    </div>
  );
}

function MatchListCard({
  title,
  icon,
  countLabel,
  isLoading,
  emptyLabel,
  matches,
  evaluationsByMatchId,
  onGeneratePoster,
}: {
  readonly title: string;
  readonly icon: ReactNode;
  readonly countLabel: string;
  readonly isLoading: boolean;
  readonly emptyLabel: string;
  readonly matches: readonly TeamMatchSummary[];
  readonly evaluationsByMatchId: ReadonlyMap<string, CoachMatchEvaluation>;
  readonly onGeneratePoster?: (data: PreMatchPosterData) => void;
}) {
  const navigate = useNavigate();

  return (
    <section className="overflow-hidden rounded-xl border border-border bg-card">
      <header className="flex items-center justify-between gap-3 border-b border-border bg-muted/30 px-4 py-2.5">
        <div className="flex items-center gap-2">
          {icon}
          <h3 className="font-display text-sm font-semibold uppercase tracking-wider">{title}</h3>
        </div>
        <span className="text-[11px] text-muted-foreground">{countLabel}</span>
      </header>
      {isLoading ? (
        <p className="p-4 text-center text-xs text-muted-foreground">Carregando partidas...</p>
      ) : matches.length === 0 ? (
        <p className="p-4 text-center text-xs text-muted-foreground">{emptyLabel}</p>
      ) : (
        <ul className="divide-y divide-border">
          {matches.map((match) => {
            const evaluation = evaluationsByMatchId.get(match.id);
            return (
              <li
                key={match.id}
                className="flex flex-col gap-3 px-4 py-2.5 sm:flex-row sm:items-center sm:justify-between"
              >
                <button
                  type="button"
                  className="min-w-0 flex-1 text-left"
                  onClick={() => {
                    void navigate(entityPaths.match(match.id));
                  }}
                >
                  <p className="truncate text-sm font-medium">
                    {match.teamAName} <span className="text-muted-foreground">vs</span>{" "}
                    {match.teamBName}
                    {match.teamAScore != null && match.teamBScore != null ? (
                      <span className="ml-2 font-mono text-xs text-muted-foreground">
                        {match.teamAScore}–{match.teamBScore}
                      </span>
                    ) : null}
                  </p>
                  <p className="mt-0.5 inline-flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] text-muted-foreground">
                    <span>{match.tournamentName}</span>
                    {match.matchDate ? (
                      <>
                        <span aria-hidden>·</span>
                        <Calendar className="h-3 w-3" aria-hidden />
                        {formatMatchDate(match.matchDate)}
                      </>
                    ) : (
                      <>
                        <span aria-hidden>·</span>
                        <span>Data a definir</span>
                      </>
                    )}
                    {match.location ? (
                      <>
                        <span aria-hidden>·</span>
                        <MapPin className="h-3 w-3" aria-hidden />
                        <span className="truncate">{match.location}</span>
                      </>
                    ) : null}
                  </p>
                </button>
                <div className="flex shrink-0 items-center gap-2">
                  {evaluation ? (
                    <Button
                      type="button"
                      size="sm"
                      variant={evaluation.isSubmitted ? "outline" : "default"}
                      className="h-8 text-xs"
                      onClick={() => {
                        void navigate(`${APP_ROUTE_PATHS.evaluations}/${evaluation.id}`, {
                          state: { from: "team" },
                        });
                      }}
                    >
                      {evaluation.isSubmitted ? "Ver" : "Avaliar"}
                    </Button>
                  ) : null}
                  {onGeneratePoster && match.matchDate ? (
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      className="h-8 text-xs"
                      onClick={() => onGeneratePoster(toPosterData(match))}
                    >
                      <ImageIcon className="mr-1 h-3.5 w-3.5" aria-hidden />
                      Gerar poster
                    </Button>
                  ) : null}
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}

function toPosterData(match: TeamMatchSummary): PreMatchPosterData {
  return {
    tournamentName: match.tournamentName,
    teamA: match.teamAName,
    teamB: match.teamBName,
    date: match.matchDate ? match.matchDate.slice(0, 10) : "",
    time: match.matchDate ? formatMatchClock(match.matchDate) : undefined,
    venue: match.location ?? undefined,
    teamABranding: {
      primaryColor: match.teamAPrimaryColor,
      secondaryColor: match.teamASecondaryColor,
      accentColor: match.teamAAccentColor,
    },
    teamBBranding: {
      primaryColor: match.teamBPrimaryColor,
      secondaryColor: match.teamBSecondaryColor,
      accentColor: match.teamBAccentColor,
    },
  };
}

function formatMatchClock(iso: string): string {
  const date = new Date(iso);
  const hours = date.getUTCHours().toString().padStart(2, "0");
  const minutes = date.getUTCMinutes().toString().padStart(2, "0");
  return `${hours}:${minutes}`;
}
