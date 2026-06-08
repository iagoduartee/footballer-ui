import { usePublicCoachProfileQuery } from "@/modules/profile/queries/usePublicCoachProfileQuery";

export function usePublicCoachProfile(coachId: string | undefined) {
  const query = usePublicCoachProfileQuery(coachId);
  const errorMessage =
    query.error instanceof Error ? query.error.message : query.error ? "Erro ao carregar perfil." : null;

  return {
    data: query.data,
    isLoading: query.isLoading,
    error: errorMessage,
  };
}
