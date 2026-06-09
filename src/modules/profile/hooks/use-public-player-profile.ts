import { ApiError } from "@/core/api/errors";
import { usePublicPlayerProfileQuery } from "@/modules/profile/queries/usePublicPlayerProfileQuery";

function resolvePublicProfileError(error: unknown): string {
  if (error instanceof ApiError) {
    if (error.status === 404) {
      return "Perfil não encontrado.";
    }
    return error.message;
  }

  if (error instanceof Error) {
    return error.message;
  }

  return "Não foi possível carregar o perfil.";
}

export function usePublicPlayerProfile(playerId: string | undefined) {
  const query = usePublicPlayerProfileQuery(playerId);

  const trimmed = playerId?.trim() ?? "";
  const isLoading = trimmed.length > 0 && query.isLoading;
  const error =
    trimmed.length === 0
      ? "Perfil não encontrado."
      : query.isError
        ? resolvePublicProfileError(query.error)
        : null;

  return {
    data: query.data ?? null,
    isLoading,
    error,
  };
}
