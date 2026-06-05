import type { Match } from "@/shared/types";
import { formatMatchDate } from "@/shared/utils";

export type PlayerRatingChartPoint = {
  readonly matchId: string;
  readonly label: string;
  readonly opponent: string;
  readonly dateLabel: string;
  readonly rating: number;
};

export function buildPlayerRatingChartPoints(
  matches: readonly Match[],
): PlayerRatingChartPoint[] {
  return matches
    .filter((match) => match.rating > 0)
    .slice()
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
    .map((match) => ({
      matchId: match.id,
      label: match.opponentShort,
      opponent: match.opponent,
      dateLabel: formatMatchDate(match.date),
      rating: match.rating,
    }));
}
