import { parseFutsalPosition } from "@/components/PositionBadge";
import type {
  DiscoverPlayer,
  DiscoverPlayersResult,
  DiscoverSearchResult,
} from "@/modules/discover/types/discover.types";
import { mapGlobalSearchResponse } from "@/modules/global-search/services/global-search.mappers";
import type {
  GlobalSearchPlayerApi,
  GlobalSearchResponseApi,
} from "@/modules/global-search/types/global-search.api.types";

function normalizeText(value: string | null | undefined, fallback = ""): string {
  const trimmed = value?.trim();
  return trimmed && trimmed.length > 0 ? trimmed : fallback;
}

export function mapDiscoverPlayerFromApi(dto: GlobalSearchPlayerApi): DiscoverPlayer {
  const position = normalizeText(dto.position, "N/A");

  return {
    id: dto.id,
    name: normalizeText(dto.name, "Jogador"),
    position,
    parsedPosition: parseFutsalPosition(position),
    averageRating: dto.averageRating,
    totalGoals: dto.totalGoals ?? 0,
    totalAssists: dto.totalAssists ?? 0,
    mvpCount: dto.mvpCount ?? 0,
    teamName: normalizeText(dto.teamName, "Sem clube"),
    age: dto.age ?? null,
    city: dto.city ? normalizeText(dto.city) : null,
    state: dto.state ? normalizeText(String(dto.state)) : null,
    isAvailableForOffers: dto.isAvailableForOffers ?? false,
  };
}

export function mapDiscoverPlayersFromSearchResponse(
  dto: GlobalSearchResponseApi,
): DiscoverPlayersResult {
  const players = Array.isArray(dto.players) ? dto.players.map(mapDiscoverPlayerFromApi) : [];
  return {
    total: players.length,
    players,
  };
}

export function mapDiscoverSearchFromSearchResponse(
  dto: GlobalSearchResponseApi,
): DiscoverSearchResult {
  const mapped = mapGlobalSearchResponse(dto);
  const players = Array.isArray(dto.players) ? dto.players.map(mapDiscoverPlayerFromApi) : [];

  return {
    players,
    coaches: mapped.coaches,
    teams: mapped.teams,
    tournaments: mapped.tournaments,
  };
}
