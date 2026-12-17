import { httpClient } from "@/core/api/httpClient";
import { mapCoachMatchEvaluationDetailApi } from "@/modules/evaluation/services/coach-match-evaluation.mappers";
import {
  mapCoachMatchEvaluationListApi,
  type CoachMatchEvaluationListItemApi,
} from "@/modules/evaluation/services/coach-match-evaluation-list.mappers";
import type {
  CoachMatchEvaluationDetail,
  CoachMatchEvaluationListItem,
} from "@/modules/evaluation/types/evaluation.types";

export type CoachMatchEvaluationMatchPlayerStatApi = {
  readonly id: string;
  readonly didPlay: boolean;
  readonly goals: number;
  readonly assists: number;
  readonly yellowCards: number;
  readonly redCards: number;
  readonly isMvp: boolean;
};

export type CoachMatchEvaluationPlayerEvaluationApi = {
  readonly id: string;
  readonly tacticalScore: number;
  readonly technicalScore: number;
  readonly physicalScore: number;
  readonly teamplayScore: number;
  readonly overallScore: number;
};

export type CoachMatchEvaluationPlayerApi = {
  readonly playerId: string;
  readonly name: string;
  readonly username: string | null;
  readonly position: string;
  readonly teamId: string;
  readonly teamName: string;
  readonly matchPlayerStat: CoachMatchEvaluationMatchPlayerStatApi;
  readonly playerEvaluation: CoachMatchEvaluationPlayerEvaluationApi | null;
};

export type CoachMatchEvaluationTeamApi = {
  readonly id: string;
  readonly name: string;
  readonly coach: {
    readonly id: string;
    readonly name: string;
  };
};

export type CoachMatchEvaluationMatchApi = {
  readonly id: string;
  readonly teamA: CoachMatchEvaluationTeamApi;
  readonly teamB: CoachMatchEvaluationTeamApi;
  readonly matchDate: string;
  readonly teamAScore: number;
  readonly teamBScore: number;
  readonly status: string;
};

export type CoachMatchEvaluationDetailApi = {
  readonly id: string;
  readonly isSubmitted: boolean;
  readonly submittedAt: string | null;
  readonly match: CoachMatchEvaluationMatchApi;
  readonly players: readonly CoachMatchEvaluationPlayerApi[];
};

export type CoachMatchEvaluationPlayerSubmitApi = {
  readonly playerId: string;
  readonly tacticalScore: number;
  readonly physicalScore: number;
  readonly technicalScore: number;
  readonly teamplayScore: number;
};

export type CoachMatchEvaluationSubmitApi = {
  readonly playerEvaluations: readonly CoachMatchEvaluationPlayerSubmitApi[];
};

export async function listCoachMatchEvaluations(): Promise<
  readonly CoachMatchEvaluationListItem[]
> {
  const response = await httpClient.get<readonly CoachMatchEvaluationListItemApi[]>(
    "/coaches/me/match-evaluations",
  );
  return mapCoachMatchEvaluationListApi(response.data);
}

export async function getCoachMatchEvaluationDetail(
  evaluationId: string,
): Promise<CoachMatchEvaluationDetail> {
  const response = await httpClient.get<CoachMatchEvaluationDetailApi>(
    `/coaches/me/match-evaluations/${evaluationId}`,
  );
  return mapCoachMatchEvaluationDetailApi(response.data);
}

export async function submitCoachMatchEvaluation(
  evaluationId: string,
  input: CoachMatchEvaluationSubmitApi,
): Promise<void> {
  await httpClient.post(
    `/coaches/me/match-evaluations/${evaluationId}/submit`,
    input,
  );
}
