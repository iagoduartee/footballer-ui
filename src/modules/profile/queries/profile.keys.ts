export const profileKeys = {
  all: ["profile"] as const,
  me: () => [...profileKeys.all, "me", "player"] as const,
  coachMe: () => [...profileKeys.all, "me", "coach"] as const,
  publicPlayer: (playerId: string) => [...profileKeys.all, "public", "player", playerId] as const,
  publicCoach: (coachId: string) => [...profileKeys.all, "public", "coach", coachId] as const,
  matchHistoryMe: (pageSize: number) =>
    [...profileKeys.all, "me", "player", "match-history", pageSize] as const,
  matchHistoryPublic: (playerId: string, pageSize: number) =>
    [...profileKeys.all, "public", "player", playerId, "match-history", pageSize] as const,
  feed: (playerId: string, pageSize: number) =>
    [...profileKeys.all, "player", playerId, "feed", pageSize] as const,
};
