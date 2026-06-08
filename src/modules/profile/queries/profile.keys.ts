export const profileKeys = {
  all: ["profile"] as const,
  me: () => [...profileKeys.all, "me", "player"] as const,
  coachMe: () => [...profileKeys.all, "me", "coach"] as const,
  publicPlayer: (playerId: string) => [...profileKeys.all, "public", "player", playerId] as const,
  publicCoach: (coachId: string) => [...profileKeys.all, "public", "coach", coachId] as const,
};
