import type {
  GlobalSearchItem,
  GlobalSearchResults,
} from "@/modules/global-search/types/global-search.types";

/** Flat list order matches dropdown render: players → coaches → teams → tournaments. */
export function flattenGlobalSearchResults(results: GlobalSearchResults): readonly GlobalSearchItem[] {
  return [
    ...results.players,
    ...results.coaches,
    ...results.teams,
    ...results.tournaments,
  ];
}

export function indexOfGlobalSearchItem(
  flat: readonly GlobalSearchItem[],
  item: GlobalSearchItem,
): number {
  return flat.indexOf(item);
}
