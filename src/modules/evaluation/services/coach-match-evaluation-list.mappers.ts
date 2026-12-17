import type { CoachMatchEvaluationListItem } from "@/modules/evaluation/types/evaluation.types";

export type CoachMatchEvaluationListMatchApi = {
  readonly id: string;
  readonly teamA: { readonly name: string };
  readonly teamB: { readonly name: string };
  readonly matchDate: string | null;
  readonly teamAScore: number | null;
  readonly teamBScore: number | null;
  readonly tournamentName: string;
};

export type CoachMatchEvaluationListItemApi = {
  readonly id: string;
  readonly isSubmitted: boolean;
  readonly submittedAt: string | null;
  readonly createdAt: string;
  readonly match: CoachMatchEvaluationListMatchApi;
};

export function mapCoachMatchEvaluationListApi(
  items: readonly CoachMatchEvaluationListItemApi[],
): readonly CoachMatchEvaluationListItem[] {
  return items.map((item) => ({
    id: item.id,
    matchId: item.match.id,
    teamA: item.match.teamA.name,
    teamB: item.match.teamB.name,
    date: item.match.matchDate,
    scoreA: item.match.teamAScore,
    scoreB: item.match.teamBScore,
    tournamentName: item.match.tournamentName,
    isSubmitted: item.isSubmitted,
    submittedAt: item.submittedAt,
    createdAt: item.createdAt,
  }));
}
