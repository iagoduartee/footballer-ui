export const adminKeys = {
  all: ["admin"] as const,
  dashboardStats: () => [...adminKeys.all, "dashboard-stats"] as const,
  users: (query: { page: number; limit: number; q?: string }) =>
    [...adminKeys.all, "users", query] as const,
  userDetail: (userId: string) => [...adminKeys.all, "users", userId] as const,
  tournaments: (query: { page: number; limit: number; status?: string }) =>
    [...adminKeys.all, "tournaments", query] as const,
  tournamentDetail: (tournamentId: string) =>
    [...adminKeys.all, "tournaments", tournamentId] as const,
};
