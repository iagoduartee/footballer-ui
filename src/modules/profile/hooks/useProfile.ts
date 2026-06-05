import { usePlayerProfileQuery } from "@/modules/profile/queries/usePlayerProfileQuery";

export function useProfile() {
  const query = usePlayerProfileQuery();

  return {
    data: query.data ?? null,
    isLoading: query.isLoading,
    error:
      query.error instanceof Error
        ? query.error.message
        : query.error
          ? String(query.error)
          : null,
  };
}
