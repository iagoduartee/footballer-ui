export const matchKeys = {
  all: ["match"] as const,
  detail: (matchId: string) => [...matchKeys.all, "detail", matchId] as const,
};
