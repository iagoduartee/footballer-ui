import { useCoachProfileQuery } from "@/modules/profile/queries/useCoachProfileQuery";

export function useCoachProfile() {
  const query = useCoachProfileQuery();
  const errorMessage =
    query.error instanceof Error ? query.error.message : query.error ? "Erro ao carregar perfil." : null;

  return {
    data: query.data,
    isLoading: query.isLoading,
    error: errorMessage,
  };
}
