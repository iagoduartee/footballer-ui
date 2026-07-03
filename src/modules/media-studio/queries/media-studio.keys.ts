export const mediaStudioKeys = {
  all: ["media-studio"] as const,
  lastMatch: () => [...mediaStudioKeys.all, "last-match"] as const,
  teams: () => [...mediaStudioKeys.all, "teams"] as const,
  teamPerformance: (teamId: string) =>
    [...mediaStudioKeys.all, "team-performance", teamId] as const,
};
