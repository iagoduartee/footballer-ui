const API_ERROR_MESSAGES: Record<string, string> = {
  "Invalid email or password": "E-mail ou senha inválidos",
  "Invalid credentials": "Credenciais inválidas",
  "Login failed": "Falha ao realizar login",
  "Authorization token is required": "Token de autorização é obrigatório",
  "Invalid authorization token": "Token de autorização inválido",
  "Unexpected API error": "Erro inesperado na API",
  "Unknown error": "Erro desconhecido",
  "Network Error": "Erro de conexão. Verifique sua internet.",
  "Request failed with status code 401": "Não autorizado. Faça login novamente.",
  "Request failed with status code 403": "Você não tem permissão para esta ação.",
  "Request failed with status code 404": "Recurso não encontrado.",
  "Request failed with status code 409": "Conflito ao processar a solicitação.",
  "Request failed with status code 500": "Erro interno do servidor. Tente novamente.",
  "Internal server error": "Erro interno do servidor. Tente novamente.",
  "A pending invitation already exists for this player":
    "Já existe um convite pendente para este jogador.",
  "This player already has an invitation from this team":
    "Este jogador já recebeu um convite deste time.",
  "Player is already an active member of this team": "Este jogador já faz parte do time.",
};

export function translateApiErrorMessage(message: string): string {
  const trimmed = message.trim();
  if (!trimmed) return "Erro desconhecido";

  const exact = API_ERROR_MESSAGES[trimmed];
  if (exact) return exact;

  for (const [english, portuguese] of Object.entries(API_ERROR_MESSAGES)) {
    if (trimmed.includes(english)) {
      return trimmed.replace(english, portuguese);
    }
  }

  return trimmed;
}
