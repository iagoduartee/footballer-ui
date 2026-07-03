import type { TournamentStatus } from "@/modules/organizer/types/organizer.types";

export function mapBackendTournamentStatus(status: string | undefined): TournamentStatus {
  const normalized = status?.trim().toUpperCase().replace(/\s+/g, "_");

  if (normalized === "IN_PROGRESS") return "In Progress";
  if (normalized === "FINISHED") return "Finished";
  if (normalized === "UPCOMING") return "Upcoming";
  if (normalized === "CANCELED" || normalized === "CANCELLED") return "Canceled";
  if (normalized === "DRAFT") return "Draft";

  return "Upcoming";
}

export function getDefaultRoleLabel(role: string | null): string {
  if (role === "PLAYER") return "Jogador";
  if (role === "COACH") return "Técnico";
  if (role === "COMPETITION_ORGANIZER") return "Organizador";
  if (role === "PLATFORM_ADMIN") return "Administrador";
  return "Sem papel";
}
