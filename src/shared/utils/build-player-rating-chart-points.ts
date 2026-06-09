import type { Match, MatchResult } from "@/shared/types";

export type PlayerRatingChartPoint = {
  readonly matchId: string;
  readonly index: number;
  readonly label: string;
  readonly short: string;
  readonly opponent: string;
  readonly dateLabel: string;
  readonly rating: number;
  readonly average: number;
  readonly goals: number;
  readonly assists: number;
  readonly isMvp: boolean;
  readonly isBest: boolean;
  readonly isWorst: boolean;
  readonly result: MatchResult;
};

export function buildPlayerRatingChartPoints(
  matches: readonly Match[],
): PlayerRatingChartPoint[] {
  const ratedMatches = matches
    .filter((match) => match.rating > 0)
    .slice()
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

  if (ratedMatches.length === 0) {
    return [];
  }

  const best = ratedMatches.reduce(
    (peak, match) => (match.rating > peak ? match.rating : peak),
    ratedMatches[0].rating,
  );
  const worst = ratedMatches.reduce(
    (low, match) => (match.rating < low ? match.rating : low),
    ratedMatches[0].rating,
  );

  return ratedMatches.map((match, index) => {
    const window = ratedMatches.slice(Math.max(0, index - 2), index + 1);
    const average =
      window.reduce((sum, item) => sum + item.rating, 0) / window.length;

    return {
      matchId: match.id,
      index,
      label: match.opponentShort,
      short: match.opponentShort,
      opponent: match.opponent,
      dateLabel: match.date,
      rating: match.rating,
      average: Number(average.toFixed(2)),
      goals: match.goals,
      assists: match.assists,
      isMvp: match.isMvp === true || match.rating >= 8,
      isBest: match.rating === best,
      isWorst: match.rating === worst,
      result: match.result,
    };
  });
}
