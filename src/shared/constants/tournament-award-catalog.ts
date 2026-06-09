import { Handshake, Star, Target, type LucideIcon } from "lucide-react";
import type { AchievementHighlightBadgeTone } from "@/shared/types/player-achievement.types";

export type TournamentAwardType = "BEST_PLAYER" | "TOP_SCORER" | "TOP_ASSIST";

type TournamentAwardCatalogEntry = {
  readonly label: string;
  readonly shortLabel: string;
  readonly icon: LucideIcon;
  readonly tone: AchievementHighlightBadgeTone;
};

export const TOURNAMENT_AWARD_CATALOG: Record<TournamentAwardType, TournamentAwardCatalogEntry> = {
  BEST_PLAYER: {
    label: "Craque",
    shortLabel: "Craque",
    icon: Star,
    tone: "gold",
  },
  TOP_SCORER: {
    label: "Artilheiro",
    shortLabel: "Artilheiro",
    icon: Target,
    tone: "primary",
  },
  TOP_ASSIST: {
    label: "Garçom",
    shortLabel: "Garçom",
    icon: Handshake,
    tone: "info",
  },
};

export function formatTournamentAwardStatLabel(
  type: TournamentAwardType,
  statValue: number,
): string {
  if (type === "TOP_SCORER") {
    return `${statValue} ${statValue === 1 ? "gol" : "gols"}`;
  }
  if (type === "TOP_ASSIST") {
    return `${statValue} ${statValue === 1 ? "assistência" : "assistências"}`;
  }
  return "";
}
