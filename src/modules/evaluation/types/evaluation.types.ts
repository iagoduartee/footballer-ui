import type { Position } from "@/shared/types";

export type PlayerRatingField =
  | "tactical_rating"
  | "physical_rating"
  | "technical_rating"
  | "team_play";

export type PlayerRatingScores = Record<PlayerRatingField, number>;

export type EvaluationPlayerMatchStats = {
  readonly played: boolean;
  readonly goals: number;
  readonly assists: number;
  readonly yellow: number;
  readonly red: number;
  readonly isMvp: boolean;
};

export type EvaluationPlayer = {
  readonly id: string;
  readonly name: string;
  readonly username: string | null;
  readonly position: Position;
  /** Texto original da API para exibicao no badge quando necessario. */
  readonly positionLabel: string;
  readonly number: number;
  readonly teamId: string;
  readonly matchStats: EvaluationPlayerMatchStats;
  ratings: PlayerRatingScores;
  /** Mock/local — ainda não enviado à API no submit. */
  notes?: string;
};

export type CoachMatchEvaluationDetail = MatchEvaluationContext;

export type CoachEvaluationOrigin = "list" | "dashboard" | "team";

export type CoachMatchEvaluationListItem = {
  readonly id: string;
  readonly matchId: string;
  readonly teamA: string;
  readonly teamB: string;
  readonly date: string | null;
  readonly scoreA: number | null;
  readonly scoreB: number | null;
  readonly tournamentName: string;
  readonly isSubmitted: boolean;
  readonly submittedAt: string | null;
  readonly createdAt: string;
};

export type MatchEvaluationContext = {
  readonly evaluationId: string;
  readonly matchId: string;
  readonly teamA: string;
  readonly teamB: string;
  readonly coachTeamName: string;
  readonly date: string;
  readonly matchStatus: string;
  readonly scoreA: number;
  readonly scoreB: number;
  readonly isSubmitted: boolean;
  readonly players: EvaluationPlayer[];
};

export const RATING_FIELDS: readonly {
  readonly key: PlayerRatingField;
  readonly label: string;
}[] = [
  { key: "tactical_rating", label: "Tática" },
  { key: "physical_rating", label: "Físico" },
  { key: "technical_rating", label: "Técnico" },
  { key: "team_play", label: "Trabalho em equipe" },
] as const;

export function createEmptyRatings(): PlayerRatingScores {
  return {
    tactical_rating: 0,
    physical_rating: 0,
    technical_rating: 0,
    team_play: 0,
  };
}

export function isPlayerFullyRated(ratings: PlayerRatingScores): boolean {
  return RATING_FIELDS.every(({ key }) => ratings[key] > 0);
}

export type CoachMatchEvaluationDraft = {
  readonly evaluationId: string;
  readonly playerRatings: Record<string, PlayerRatingScores>;
  readonly playerNotes: Record<string, string>;
  readonly submitted: boolean;
};
