import { useState } from "react";
import { Instagram, Share2, Sparkles } from "lucide-react";
import { Button } from "@/shared/components/ui/button";
import { PlayerAchievementBadge } from "@/shared/components/player-achievement-badge";
import { MatchShareDialog } from "@/modules/match/components/match-share-dialog";
import type {
  MatchDetails,
  MatchDetailsPlayerPerformance,
} from "@/modules/match/types/match-details.types";
import type { HighlightBadge } from "@/modules/match/types/player-highlights.types";
import type { MatchSharePayload } from "@/modules/match/types/match-share.types";
import { getPlayerSide } from "@/modules/match/utils/match-details-view.utils";
import { formatMatchDate } from "@/shared/utils";

type MatchPlayerHighlightsProps = {
  match: MatchDetails;
  player: MatchDetailsPlayerPerformance;
  highlights: HighlightBadge[];
};

function buildSharePayload(
  match: MatchDetails,
  player: MatchDetailsPlayerPerformance,
  highlights: HighlightBadge[],
): MatchSharePayload {
  return {
    playerName: player.name,
    rating: player.rating,
    goals: player.goals,
    assists: player.assists,
    highlights: highlights.map((badge) => ({ label: badge.label })),
    teamAName: match.teamA.name,
    teamBName: match.teamB.name,
    scoreA: match.scoreA,
    scoreB: match.scoreB,
    tournamentName: match.tournamentName,
    date: formatMatchDate(match.date),
  };
}

export function MatchPlayerHighlights({
  match,
  player,
  highlights,
}: MatchPlayerHighlightsProps) {
  const [isShareOpen, setIsShareOpen] = useState(false);
  const side = getPlayerSide(match, player);
  const teamName = side === "A" ? match.teamA.name : match.teamB.name;

  if (!player.played) {
    return (
      <section className="rounded-2xl border border-border bg-card p-5">
        <h2 className="font-display text-sm font-bold uppercase tracking-[0.22em] text-muted-foreground">
          Seus Destaques
        </h2>
        <p className="mt-3 text-sm text-muted-foreground">Voce nao atuou nesta partida.</p>
      </section>
    );
  }

  if (highlights.length === 0) {
    return null;
  }

  const sharePayload = buildSharePayload(match, player, highlights);

  return (
    <>
      <section className="relative overflow-hidden rounded-2xl border border-border bg-card p-5 sm:p-6">
        <div
          className="pointer-events-none absolute inset-0 opacity-60"
          style={{
            background:
              "radial-gradient(600px 200px at 100% 0%, color-mix(in oklab, var(--primary) 10%, transparent), transparent 60%)",
          }}
        />
        <div className="relative flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="flex items-center gap-2 font-display text-sm font-bold uppercase tracking-[0.22em] text-foreground">
              <Sparkles className="h-4 w-4 text-primary" />
              Seus Destaques
            </h2>
            <p className="mt-1 text-xs text-muted-foreground">
              {player.name} · {teamName} · Nota {player.rating.toFixed(1)}
            </p>
          </div>
          <Button
            type="button"
            size="sm"
            className="h-9 gap-2 rounded-full bg-gradient-to-r from-primary via-primary to-emerald-400 px-4 font-semibold text-primary-foreground shadow-[0_8px_24px_-8px_color-mix(in_oklab,var(--primary)_70%,transparent)] hover:opacity-95"
            onClick={() => setIsShareOpen(true)}
          >
            <Instagram className="h-3.5 w-3.5 sm:hidden" aria-hidden />
            <Share2 className="hidden h-3.5 w-3.5 sm:block" aria-hidden />
            Compartilhar
          </Button>
        </div>

        <div className="relative mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
          {highlights.map((badge) => (
            <PlayerAchievementBadge key={badge.id} {...badge} />
          ))}
        </div>
      </section>

      <MatchShareDialog open={isShareOpen} onOpenChange={setIsShareOpen} payload={sharePayload} />
    </>
  );
}
