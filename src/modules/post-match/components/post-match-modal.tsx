import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowRight,
  Award,
  PartyPopper,
  Share2,
  Sparkles,
  Star,
  Target,
  TrendingUp,
  Trophy,
  X,
} from "lucide-react";
import { useAuth } from "@/core/auth/AuthContext";
import { APP_ROUTE_PATHS } from "@/core/auth/role-config";
import { MatchShareDialog } from "@/modules/match/components/match-share-dialog";
import { PostMatchStatChip } from "@/modules/post-match/components/post-match-stat-chip";
import { useMarkPostMatchSeenMutation } from "@/modules/post-match/queries/use-mark-post-match-seen-mutation";
import { mapAchievementsToHighlightBadges } from "@/modules/match/services/player-achievements.service";
import type { PostMatchExperience } from "@/modules/post-match/types/post-match.types";
import {
  buildPostMatchMessage,
  buildPostMatchProgressionLines,
} from "@/modules/post-match/utils/build-post-match-message";
import { buildPostMatchSharePayload } from "@/modules/post-match/utils/build-post-match-share-payload";
import { PlayerAchievementBadge } from "@/shared/components/player-achievement-badge";
import { Button } from "@/shared/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/shared/components/ui/dialog";
import { formatMatchDate, toOpponentShort } from "@/shared/utils";

type PostMatchModalProps = {
  readonly experience: PostMatchExperience;
  readonly open: boolean;
  readonly onOpenChange: (open: boolean) => void;
};

function Confetti() {
  const pieces = useMemo(
    () =>
      Array.from({ length: 28 }).map((_, index) => ({
        id: index,
        left: Math.random() * 100,
        delay: Math.random() * 1.2,
        duration: 1.6 + Math.random() * 1.5,
        rotate: Math.floor(Math.random() * 360),
        color: ["#facc15", "#22c55e", "#38bdf8", "#f472b6", "#a78bfa"][index % 5],
      })),
    [],
  );

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <style>{`@keyframes pm-fall { to { transform: translateY(140%) rotate(720deg); opacity: 0; } }`}</style>
      {pieces.map((piece) => (
        <span
          key={piece.id}
          style={{
            position: "absolute",
            left: `${piece.left}%`,
            top: "-10%",
            width: 8,
            height: 12,
            background: piece.color,
            borderRadius: 2,
            transform: `rotate(${piece.rotate}deg)`,
            animation: `pm-fall ${piece.duration}s ${piece.delay}s linear forwards`,
          }}
        />
      ))}
    </div>
  );
}

function resultLabel(result: PostMatchExperience["result"]): string {
  if (result === "W") return "Vitoria";
  if (result === "D") return "Empate";
  return "Derrota";
}

function resultTone(result: PostMatchExperience["result"]): string {
  if (result === "W") {
    return "from-primary/30 to-primary/0 text-primary border-primary/30";
  }
  if (result === "D") {
    return "from-muted to-transparent text-muted-foreground border-border";
  }
  return "from-destructive/20 to-transparent text-destructive border-destructive/30";
}

export function PostMatchModal({ experience, open, onOpenChange }: PostMatchModalProps) {
  const navigate = useNavigate();
  const markSeenMutation = useMarkPostMatchSeenMutation();
  const [isShareOpen, setIsShareOpen] = useState(false);

  const message = buildPostMatchMessage(experience);
  const progressionLines = buildPostMatchProgressionLines(experience);
  const achievementBadges = mapAchievementsToHighlightBadges(experience.achievements);
  const sharePayload = buildPostMatchSharePayload(experience);
  const opponentShort = toOpponentShort(experience.opponentTeamName);
  const formattedDate = experience.matchDate ? formatMatchDate(experience.matchDate) : null;

  function markSeen() {
    if (!markSeenMutation.isPending) {
      markSeenMutation.mutate(experience.id);
    }
  }

  function handleOpenChange(nextOpen: boolean) {
    if (!nextOpen) {
      markSeen();
    }
    onOpenChange(nextOpen);
  }

  function handleViewDetails() {
    markSeen();
    onOpenChange(false);
    navigate(`${APP_ROUTE_PATHS.matches}/${experience.matchId}`);
  }

  function handleShareOpen() {
    setIsShareOpen(true);
  }

  useEffect(() => {
    if (!open) {
      setIsShareOpen(false);
    }
  }, [open]);

  return (
    <>
      <Dialog open={open} onOpenChange={handleOpenChange}>
        <DialogContent className="max-h-[90vh] max-w-md gap-0 overflow-hidden border-border bg-card p-0 sm:max-w-md [&>button:last-child]:hidden">
          <div className="relative max-h-[90vh] overflow-y-auto">
            {experience.isMvp ? <Confetti /> : null}
            <button
              type="button"
              onClick={() => handleOpenChange(false)}
              className="absolute right-3 top-3 z-10 rounded-md p-1 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
              aria-label="Fechar"
            >
              <X className="h-4 w-4" />
            </button>

          <div className="relative overflow-hidden p-5 pb-3 text-center">
            <div
              className="pointer-events-none absolute inset-x-0 -top-24 h-48"
              style={{
                background:
                  "radial-gradient(closest-side, color-mix(in oklab, var(--primary) 35%, transparent), transparent)",
              }}
            />
            <div className="relative">
              <div className="inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-primary">
                <PartyPopper className="h-3 w-3" aria-hidden />
                Pos-partida
              </div>
              <DialogTitle className="mt-3 font-display text-2xl font-extrabold tracking-tight">
                {message}
              </DialogTitle>
              <DialogDescription className="mt-1 text-xs text-muted-foreground">
                {experience.tournamentName}
                {formattedDate ? ` · ${formattedDate}` : null}
              </DialogDescription>
              <p className="mt-2 text-sm font-semibold text-primary">{experience.performanceTitle}</p>
            </div>
          </div>

          <div className="mx-5 mb-4 rounded-2xl border border-border bg-background/40 p-4">
            <div className="flex items-center justify-between">
              <div className="flex-1 text-center">
                <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground">
                  {experience.playerTeamName}
                </div>
                <div className="mt-1 font-display text-4xl font-extrabold tabular-nums text-foreground">
                  {experience.scoreFor}
                </div>
              </div>
              <div
                className={`mx-3 inline-flex h-9 min-w-12 items-center justify-center rounded-full border bg-gradient-to-b px-3 text-xs font-extrabold uppercase ${resultTone(experience.result)}`}
              >
                {resultLabel(experience.result)}
              </div>
              <div className="flex-1 text-center">
                <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground">
                  {opponentShort}
                </div>
                <div className="mt-1 font-display text-4xl font-extrabold tabular-nums text-muted-foreground">
                  {experience.scoreAgainst}
                </div>
              </div>
            </div>
          </div>

          <div className="mx-5 grid grid-cols-4 gap-2">
            <PostMatchStatChip
              icon={Star}
              label="Nota"
              value={experience.rating != null ? experience.rating.toFixed(1) : "—"}
              tone="gold"
            />
            <PostMatchStatChip icon={Target} label="Gols" value={experience.goals} tone="primary" />
            <PostMatchStatChip icon={Award} label="Assist." value={experience.assists} tone="info" />
            <PostMatchStatChip
              icon={Trophy}
              label="MVP"
              value={experience.isMvp ? "Sim" : "—"}
              tone={experience.isMvp ? "gold" : "info"}
            />
          </div>

          {achievementBadges.length > 0 ? (
            <div className="mx-5 mt-4">
              <div className="mb-2 flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground">
                <Sparkles className="h-3 w-3 text-primary" aria-hidden />
                Conquistas
              </div>
              <ul className="flex flex-wrap gap-1.5">
                {achievementBadges.slice(0, 4).map((badge) => (
                  <li key={badge.id}>
                    <PlayerAchievementBadge
                      id={badge.id}
                      icon={badge.icon}
                      label={badge.label}
                      tone={badge.tone}
                      variant="compact"
                    />
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          {progressionLines.length > 0 ? (
            <div className="mx-5 mt-4 rounded-xl border border-border/70 bg-background/30 p-3">
              <div className="mb-2 flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground">
                <TrendingUp className="h-3 w-3 text-primary" aria-hidden />
                Progressao
              </div>
              <ul className="space-y-1 text-sm text-foreground">
                {progressionLines.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </div>
          ) : null}

          <div className="mt-5 space-y-2 border-t border-border p-4">
            <Button
              type="button"
              onClick={handleShareOpen}
              className="h-11 w-full gap-2 rounded-full bg-gradient-to-r from-primary via-primary to-emerald-400 font-semibold text-primary-foreground shadow-md shadow-primary/25 hover:opacity-95"
            >
              <Share2 className="h-4 w-4" aria-hidden />
              Compartilhar performance
            </Button>
            <div className="grid grid-cols-2 gap-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => handleOpenChange(false)}
                className="rounded-full"
              >
                Fechar
              </Button>
              <Button
                type="button"
                onClick={handleViewDetails}
                className="rounded-full bg-primary text-primary-foreground hover:bg-primary/90"
              >
                Ver detalhes
                <ArrowRight className="ml-1.5 h-4 w-4" aria-hidden />
              </Button>
            </div>
          </div>
          </div>
        </DialogContent>
      </Dialog>

      <MatchShareDialog
        open={isShareOpen}
        onOpenChange={setIsShareOpen}
        payload={sharePayload}
      />
    </>
  );
}
