import { useState } from "react";
import { ArrowLeft, Loader2, Settings } from "lucide-react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useAuth } from "@/core/auth/AuthContext";
import { FeedbackBox, type FeedbackVariant } from "@/shared/components/FeedbackBox";
import { Button } from "@/shared/components/ui/button";
import { CoachTournamentRegisterAction } from "@/modules/coach/components/CoachTournamentRegisterAction";
import { TournamentHubFeedSection } from "@/modules/tournament-hub/components/tournament-hub-feed-section";
import { TournamentHubAwardsSection } from "@/modules/tournament-hub/components/tournament-hub-awards-section";
import { TournamentHubHero } from "@/modules/tournament-hub/components/tournament-hub-hero";
import { TournamentHubHighlightsSection } from "@/modules/tournament-hub/components/tournament-hub-highlights-section";
import {
  TournamentHubRecentMatchesSection,
  TournamentHubUpcomingMatchesSection,
} from "@/modules/tournament-hub/components/tournament-hub-matches-section";
import { TournamentHubRankingsSection } from "@/modules/tournament-hub/components/tournament-hub-rankings-section";
import { TournamentHubStandingsSection } from "@/modules/tournament-hub/components/tournament-hub-standings-section";
import { TournamentHubTeamsSection } from "@/modules/tournament-hub/components/tournament-hub-teams-section";
import { useTournamentHubPage } from "@/modules/tournament-hub/hooks/use-tournament-hub-page";

export function TournamentHubPage() {
  const { tournamentId = "" } = useParams<{ tournamentId: string }>();
  const navigate = useNavigate();
  const { role } = useAuth();
  const [feedback, setFeedback] = useState<{
    variant: FeedbackVariant;
    title: string;
    description?: string;
  } | null>(null);
  const {
    detailQuery,
    rankingsQuery,
    standingsQuery,
    highlightsQuery,
    feedQuery,
    finishedMatches,
    upcomingMatches,
    feedItems,
    awardsQuery,
  } = useTournamentHubPage(tournamentId);

  if (detailQuery.isLoading) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" aria-hidden />
      </div>
    );
  }

  if (detailQuery.isError) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-12 text-center">
        <h1 className="font-display text-2xl font-bold">Erro ao carregar torneio</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Não foi possível carregar o hub do torneio. Tente novamente.
        </p>
        <Button onClick={() => detailQuery.refetch()} className="mt-4" variant="outline">
          Tentar novamente
        </Button>
      </div>
    );
  }

  const tournament = detailQuery.data;
  if (!tournament) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-12 text-center">
        <h1 className="font-display text-3xl font-bold">Torneio não encontrado</h1>
        <Button asChild variant="outline" className="mt-4">
          <Link to="/discover">
            <ArrowLeft className="mr-1 h-4 w-4" aria-hidden />
            Voltar para explorar
          </Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-5 sm:px-6 lg:px-8">
      <div className="mb-3 flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-1 text-xs text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-3 w-3" aria-hidden />
          Voltar
        </button>
        <div className="flex flex-wrap items-center justify-end gap-2">
          {role === "coach" ? (
            <CoachTournamentRegisterAction
              tournament={tournament}
              onFeedback={(nextFeedback) =>
                setFeedback({
                  variant: nextFeedback.variant,
                  title: nextFeedback.title,
                  description: nextFeedback.description,
                })
              }
            />
          ) : null}
          {role === "organization" ? (
            <Button asChild size="sm" variant="outline">
              <Link to={`/tournaments/${tournamentId}`}>
                <Settings className="mr-1 h-3.5 w-3.5" aria-hidden />
                Gerenciar
              </Link>
            </Button>
          ) : null}
        </div>
      </div>

      {feedback ? (
        <div className="mb-4">
          <FeedbackBox
            variant={feedback.variant}
            title={feedback.title}
            description={feedback.description}
            onDismiss={() => setFeedback(null)}
          />
        </div>
      ) : null}

      <TournamentHubHero tournament={tournament} matchCount={tournament.matches.length} />

      <div className="mt-6">
        <TournamentHubStandingsSection
          standings={standingsQuery.data}
          isLoading={standingsQuery.isLoading}
        />
      </div>

      <TournamentHubAwardsSection
        tournament={tournament}
        awards={awardsQuery.data}
        isLoading={awardsQuery.isLoading}
      />

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <TournamentHubFeedSection
            items={feedItems}
            isLoading={feedQuery.isLoading}
            isError={feedQuery.isError}
            hasMore={feedQuery.hasNextPage ?? false}
            isFetchingMore={feedQuery.isFetchingNextPage}
            onRetry={() => feedQuery.refetch()}
            onLoadMore={() => feedQuery.fetchNextPage()}
          />
          <TournamentHubRecentMatchesSection matches={finishedMatches} />
          <TournamentHubUpcomingMatchesSection matches={upcomingMatches} />
        </div>
        <aside className="space-y-6">
          <TournamentHubHighlightsSection
            highlights={highlightsQuery.data}
            isLoading={highlightsQuery.isLoading}
          />
          <TournamentHubRankingsSection
            rankings={rankingsQuery.data}
            isLoading={rankingsQuery.isLoading}
          />
          <TournamentHubTeamsSection teams={tournament.teams} />
        </aside>
      </div>
    </div>
  );
}
