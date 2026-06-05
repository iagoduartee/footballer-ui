import type { DiscoverPlayersParams } from "@/modules/discover/types/discover.types";
import {
  buildGlobalSearchParams,
  stableSearchParamsKey,
} from "@/modules/global-search/utils/build-search-params";

export function buildDiscoverSearchParams(params: DiscoverPlayersParams): URLSearchParams {
  return buildGlobalSearchParams(params);
}

export function stableDiscoverParamsKey(params: DiscoverPlayersParams): string {
  return stableSearchParamsKey(params);
}
