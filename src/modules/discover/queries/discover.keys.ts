import type {
  DiscoverPlayersParams,
  DiscoverTab,
} from "@/modules/discover/types/discover.types";
import { stableDiscoverParamsKey } from "@/modules/discover/utils/serialize-discover-params";

export const discoverKeys = {
  all: ["discover"] as const,
  search: (tab: DiscoverTab, params: DiscoverPlayersParams) =>
    [...discoverKeys.all, "search", tab, stableDiscoverParamsKey(params)] as const,
  /** @deprecated Use discoverKeys.search */
  players: (params: DiscoverPlayersParams) =>
    [...discoverKeys.all, "players", stableDiscoverParamsKey(params)] as const,
};
