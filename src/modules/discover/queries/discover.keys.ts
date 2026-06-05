import type { DiscoverPlayersParams } from "@/modules/discover/types/discover.types";
import { stableDiscoverParamsKey } from "@/modules/discover/utils/serialize-discover-params";

export const discoverKeys = {
  all: ["discover"] as const,
  players: (params: DiscoverPlayersParams) =>
    [...discoverKeys.all, "players", stableDiscoverParamsKey(params)] as const,
};
