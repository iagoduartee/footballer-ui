export const evaluationKeys = {
  all: ["evaluation"] as const,
  list: () => [...evaluationKeys.all, "list"] as const,
  detail: (evaluationId: string) => [...evaluationKeys.all, "detail", evaluationId] as const,
};
