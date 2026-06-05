import type {
  GlobalSearchCoachApi,
  GlobalSearchPlayerApi,
  GlobalSearchResponseApi,
  GlobalSearchTeamApi,
  GlobalSearchTournamentApi,
} from "@/modules/global-search/types/global-search.api.types";
import type {
  GlobalSearchCoach,
  GlobalSearchPlayer,
  GlobalSearchResults,
  GlobalSearchTeam,
  GlobalSearchTournament,
  GlobalSearchTournamentStatus,
} from "@/modules/global-search/types/global-search.types";

function asArray<T>(value: readonly T[] | null | undefined): readonly T[] {
  return Array.isArray(value) ? value : [];
}

function normalizeText(value: string | null | undefined, fallback = "—"): string {
  const trimmed = value?.trim();
  return trimmed && trimmed.length > 0 ? trimmed : fallback;
}

export function mapGlobalSearchTournamentStatus(status: string): GlobalSearchTournamentStatus {
  const normalized = status.trim().toUpperCase().replace(/\s+/g, "_");

  if (normalized === "IN_PROGRESS" || normalized === "LIVE") return "in_progress";
  if (normalized === "FINISHED" || normalized === "COMPLETED") return "finished";
  return "upcoming";
}

function mapPlayer(dto: GlobalSearchPlayerApi): GlobalSearchPlayer {
  return {
    kind: "player",
    id: dto.id,
    name: normalizeText(dto.name, "Jogador"),
    position: normalizeText(dto.position, "N/A"),
    teamName: normalizeText(dto.teamName, "Sem clube"),
    averageRating: dto.averageRating ?? 0,
    avatarUrl: dto.avatarUrl ?? null,
  };
}

function mapCoach(dto: GlobalSearchCoachApi): GlobalSearchCoach {
  return {
    kind: "coach",
    id: dto.id,
    name: normalizeText(dto.name, "Técnico"),
    teamName: normalizeText(dto.currentTeamName, "Sem time"),
  };
}

function mapTeam(dto: GlobalSearchTeamApi): GlobalSearchTeam {
  const coachName = dto.coachName?.trim();
  return {
    kind: "team",
    id: dto.id,
    name: normalizeText(dto.name, "Time"),
    city: normalizeText(dto.city),
    state: normalizeText(dto.state),
    ...(coachName ? { coachName } : {}),
  };
}

function formatTournamentTeamsLabel(dto: GlobalSearchTournamentApi): string | undefined {
  const registered = dto.registeredTeams;
  if (registered == null || registered < 0) return undefined;

  const max = dto.maxTeams;
  if (max != null && max > 0) {
    return `${registered}/${max} times`;
  }
  return `${registered} ${registered === 1 ? "time" : "times"}`;
}

function mapTournament(dto: GlobalSearchTournamentApi): GlobalSearchTournament {
  const city = normalizeText(dto.city);
  const state = normalizeText(dto.state);
  const teamsLabel = formatTournamentTeamsLabel(dto);

  return {
    kind: "tournament",
    id: dto.id,
    name: normalizeText(dto.name, "Campeonato"),
    city,
    state,
    status: mapGlobalSearchTournamentStatus(dto.status ?? "Upcoming"),
    ...(teamsLabel ? { teamsLabel } : {}),
  };
}

export function mapGlobalSearchResponse(dto: GlobalSearchResponseApi): GlobalSearchResults {
  return {
    players: asArray(dto.players).map(mapPlayer),
    teams: asArray(dto.teams).map(mapTeam),
    coaches: asArray(dto.coaches).map(mapCoach),
    tournaments: asArray(dto.tournaments).map(mapTournament),
  };
}
