import type { GlobalSearchItem } from "@/modules/global-search/types/global-search.types";
import { entityPaths } from "@/shared/navigation/entity-paths";

export const globalSearchPaths = {
  player: entityPaths.player,
  team: entityPaths.team,
  coach: entityPaths.coach,
  tournament: entityPaths.tournament,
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
