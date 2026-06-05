export const evaluationKeys = {
  all: ["evaluation"] as const,
  detail: (evaluationId: string) => [...evaluationKeys.all, "detail", evaluationId] as const,
};
