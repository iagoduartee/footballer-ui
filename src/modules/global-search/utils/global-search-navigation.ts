import type { GlobalSearchItem } from "@/modules/global-search/types/global-search.types";

export const globalSearchPaths = {
  player: (id: string) => `/players/${id}`,
  team: (id: string) => `/teams/${id}`,
  coach: (id: string) => `/coaches/${id}`,
  tournament: (id: string) => `/tournaments/${id}`,
} as const;

export function getGlobalSearchItemPath(item: GlobalSearchItem): string {
  switch (item.kind) {
    case "player":
      return globalSearchPaths.player(item.id);
    case "team":
      return globalSearchPaths.team(item.id);
    case "coach":
      return globalSearchPaths.coach(item.id);
    case "tournament":
      return globalSearchPaths.tournament(item.id);
  }
}
