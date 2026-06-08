export const postMatchKeys = {
  all: ["post-match"] as const,
  pending: () => [...postMatchKeys.all, "pending"] as const,
};
