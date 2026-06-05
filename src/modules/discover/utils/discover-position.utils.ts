import type { DiscoverPlayerPositionApi } from "@/modules/discover/types/discover-players.api.types";
import type { Position } from "@/shared/types";

const POSITION_TO_API: Record<Position, DiscoverPlayerPositionApi> = {
  Goleiro: "GOLEIRO",
  Fixo: "FIXO",
  "Ala Esquerda": "ALA_ESQUERDA",
  "Ala Direita": "ALA_DIREITA",
  Pivo: "PIVO",
};

export function positionToApiParam(position: Position): DiscoverPlayerPositionApi {
  return POSITION_TO_API[position];
}

export function positionsToApiParams(
  positions: readonly Position[],
): readonly DiscoverPlayerPositionApi[] {
  return positions.map(positionToApiParam);
}
