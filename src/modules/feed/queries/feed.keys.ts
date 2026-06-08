import type { FeedListCategory } from "@/modules/feed/types/feed.types";

export const feedKeys = {
  all: ["feed"] as const,
  list: (limit: number, category: FeedListCategory) =>
    [...feedKeys.all, "list", limit, category] as const,
};
