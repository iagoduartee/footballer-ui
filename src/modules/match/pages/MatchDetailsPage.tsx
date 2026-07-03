import { useMemo } from "react";
import { ArrowLeft, Loader2 } from "lucide-react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { Button } from "@/shared/components/ui/button";
import { useAuth } from "@/core/auth/AuthContext";
import { APP_ROUTE_PATHS } from "@/core/auth/role-config";
import { MatchDetailsHeader } from "@/modules/match/components/match-details-header";
import { MatchMvpHighlight } from "@/modules/match/components/match-mvp-highlight";
import { MatchPlayerHighlights } from "@/modules/match/components/match-player-highlights";
import { MatchTeamPerformanceSection } from "@/modules/match/components/match-team-performance-section";
import { useMatchDetails } from "@/modules/match/hooks/useMatchDetails";
import { mapAchievementsToHighlightBadges } from "@/modules/match/services/player-achievements.service";
import { resolveCurrentPlayer } from "@/modules/match/services/player-highlights.service";
import { getWinningSide } from "@/modules/match/utils/match-details-view.utils";

function MatchDetailsSkeleton() {
  return (
    <div className="animate-pulse space-y-5">
      <div className="h-8 w-28 rounded-lg bg-muted" />
      <div className="h-32 rounded-lg bg-muted" />
      <div className="h-6 rounded bg-muted" />
      <div className="h-48 rounded-lg bg-muted" />
    </div>
  );
}

export function MatchDetailsPage() {
  const { matchId = "" } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { data, isLoading, isError, error } = useMatchDetails(matchId);

  const winningSide = useMemo(
    () => (data ? getWinningSide(data.scoreA, data.scoreB) : "D"),
    [data],
  );

  const currentPlayer = useMemo(() => {
    if (!data) {
      return null;
    }
    return resolveCurrentPlayer(data, user?.id ?? null, user?.name ?? null);
  }, [data, user?.id, user?.name]);

  const playerHighlights = useMemo(() => {
    if (!data?.myPlayer?.achievements.length) {
      return null;
    }
    const badges = mapAchievementsToHighlightBadges(data.myPlayer.achievements);
    return badges.length > 0 ? badges : null;
  }, [data?.myPlayer?.achievements]);

  const handleBack = () => {
    if (window.history.length > 1) {
      navigate(-1);
      return;
    }
    navigate(APP_ROUTE_PATHS.dashboard);
  };

  if (isLoading) {
    return (
      <div className="mx-auto w-full min-w-0 max-w-4xl overflow-x-hidden px-3 py-4 sm:px-6 sm:py-6 lg:px-8">
        <div className="mb-3 flex items-center gap-2 text-xs text-muted-foreground">
          <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden />
          Carregando...
        </div>
        <MatchDetailsSkeleton />
      </div>
    );
  }

  if (isError || !data) {
    return (
      <div className="mx-auto flex min-h-[50vh] max-w-4xl flex-col items-center justify-center px-4 py-12 text-center sm:px-6">
        <div className="rounded-lg border border-border/60 bg-card p-5">
          <h1 className="font-display text-lg font-bold">Partida não encontrada</h1>
          <p className="mt-1.5 text-sm text-muted-foreground">
            {error?.message ?? "Não foi possível carregar os detalhes desta partida."}
          </p>
          <div className="mt-3 flex justify-center gap-2">
            <Button type="button" variant="outline" size="sm" onClick={handleBack}>
              Voltar
            </Button>
            <Button type="button" size="sm" asChild>
              <Link to={APP_ROUTE_PATHS.dashboard}>Inicio</Link>
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full min-w-0 max-w-4xl overflow-x-hidden px-3 py-4 sm:px-6 sm:py-6 lg:px-8">
      <button
        type="button"
        onClick={handleBack}
        className="mb-3 inline-flex items-center gap-1 text-xs text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="h-3 w-3" aria-hidden />
        Voltar
      </button>

      <MatchDetailsHeader match={data} winningSide={winningSide} />

      <div className="mt-5 space-y-5">
        {data.status === "FINISHED" ? <MatchMvpHighlight match={data} /> : null}

        {currentPlayer && playerHighlights && playerHighlights.length > 0 ? (
          <MatchPlayerHighlights
            match={data}
            player={currentPlayer}
            highlights={playerHighlights}
          />
        ) : null}

        <MatchTeamPerformanceSection
          match={data}
          highlightPlayerId={currentPlayer?.id ?? null}
        />
      </div>
    </div>
  );
}
