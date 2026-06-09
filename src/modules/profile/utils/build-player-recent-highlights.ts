import type { Match } from "@/shared/types";

export type PlayerRecentHighlightTone = "gold" | "primary" | "info" | "destructive";

export type PlayerRecentHighlight = {
  readonly id: string;
  readonly label: string;
  readonly date: string;
  readonly tone: PlayerRecentHighlightTone;
};

const RECENT_HIGHLIGHTS_LIMIT = 5;

export function buildPlayerRecentHighlights(
  matches: readonly Match[],
): PlayerRecentHighlight[] {
  const highlights: PlayerRecentHighlight[] = [];

  const sorted = [...matches].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
  );

  for (const match of sorted) {
    if (match.isMvp) {
      highlights.push({
        id: `${match.id}-mvp`,
        label: `MVP · ${match.opponentShort}`,
        date: match.date,
        tone: "gold",
      });
    }

    if (match.goals >= 1) {
      highlights.push({
        id: `${match.id}-goals`,
        label: `${match.goals} gol${match.goals > 1 ? "s" : ""} vs ${match.opponentShort}`,
        date: match.date,
        tone: "primary",
      });
    }

    if (match.assists >= 2) {
      highlights.push({
        id: `${match.id}-assists`,
        label: `${match.assists} assistências vs ${match.opponentShort}`,
        date: match.date,
        tone: "info",
      });
    }
  }

  return highlights.slice(0, RECENT_HIGHLIGHTS_LIMIT);
}
