export const teamKeys = {
  all: ["team"] as const,
  public: (teamId: string) => [...teamKeys.all, "public", teamId] as const,
};
