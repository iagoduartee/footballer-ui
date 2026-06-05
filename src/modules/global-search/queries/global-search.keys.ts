export const globalSearchKeys = {
  all: ["global-search"] as const,
  search: (query: string) => [...globalSearchKeys.all, "search", query] as const,
};
