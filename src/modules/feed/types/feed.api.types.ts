export type FeedEventTypeApi =
  | "MATCH_RESULT"
  | "MVP_EARNED"
  | "ACHIEVEMENT_UNLOCKED"
  | "PLAYER_RATING_HIGHLIGHT"
  | "WINNING_STREAK"
  | "HIGH_PERFORMANCE_MATCH"
  | "TOURNAMENT_CHAMPION"
  | "TOURNAMENT_BEST_PLAYER"
  | "TOURNAMENT_TOP_SCORER"
  | "TOURNAMENT_TOP_ASSIST";

export type FeedListCategoryApi =
  | "ALL"
  | "RESULTS"
  | "MVPS"
  | "HIGHLIGHTS"
  | "TOURNAMENTS";

export type FeedEventPriorityApi = "HIGH" | "MEDIUM" | "LOW";

export type FeedActorPlayerApi = {
  readonly id: string;
  readonly name: string;
};

export type FeedActorTeamApi = {
  readonly id: string;
  readonly name: string;
};

export type FeedRelatedMatchApi = {
  readonly id: string;
};

export type FeedItemApi = {
  readonly id: string;
  readonly eventType: FeedEventTypeApi;
  readonly priority: FeedEventPriorityApi;
  readonly occurredAt: string;
  readonly actorPlayer: FeedActorPlayerApi | null;
  readonly actorTeam: FeedActorTeamApi | null;
  readonly relatedMatch: FeedRelatedMatchApi | null;
  readonly payload: Record<string, unknown>;
};

export type ListFeedResponseApi = {
  readonly items: readonly FeedItemApi[];
  readonly nextCursor: string | null;
};
