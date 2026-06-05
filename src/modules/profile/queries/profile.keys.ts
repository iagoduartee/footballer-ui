export const profileKeys = {
  all: ["profile"] as const,
  me: () => [...profileKeys.all, "me"] as const,
  publicPlayer: (playerId: string) => [...profileKeys.all, "public", playerId] as const,
};
