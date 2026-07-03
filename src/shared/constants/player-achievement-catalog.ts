import {
  Crosshair,
  Flame,
  Handshake,
  ShieldCheck,
  Sparkles,
  Star,
  Target,
  TrendingUp,
  Trophy,
  Zap,
  type LucideIcon,
} from "lucide-react";
import type {
  AchievementHighlightBadgeTone,
  PlayerAchievementType,
} from "@/shared/types/player-achievement.types";

export const ACHIEVEMENT_DISPLAY_ORDER: readonly PlayerAchievementType[] = [
  "MATCH_MVP",
  "ELITE_PERFORMANCE",
  "HAT_TRICK",
  "PLAYMAKER",
  "CLEAN_SHEET",
  "STRONG_PERFORMANCE",
  "MATCH_GOALS",
  "GOAL_CONTRIBUTION",
  "CLEAN_MATCH",
  "ABOVE_AVERAGE",
  "MATCH_WINNER",
];

const ACHIEVEMENT_TYPES = new Set<string>(ACHIEVEMENT_DISPLAY_ORDER);

export function isPlayerAchievementType(value: string): value is PlayerAchievementType {
  return ACHIEVEMENT_TYPES.has(value);
}

type AchievementCatalogEntry = {
  readonly label: string;
  readonly shortLabel: string;
  readonly icon: LucideIcon;
  readonly tone: AchievementHighlightBadgeTone;
  readonly usesNumericValue: boolean;
};

export const PLAYER_ACHIEVEMENT_CATALOG: Record<PlayerAchievementType, AchievementCatalogEntry> = {
  MATCH_MVP: {
    label: "MVP DA PARTIDA",
    shortLabel: "MVP da partida",
    icon: Star,
    tone: "gold",
    usesNumericValue: false,
  },
  ELITE_PERFORMANCE: {
    label: "PERFORMANCE DE ELITE",
    shortLabel: "Performance de elite",
    icon: Flame,
    tone: "destructive",
    usesNumericValue: false,
  },
  HAT_TRICK: {
    label: "HAT-TRICK",
    shortLabel: "Hat-trick",
    icon: Crosshair,
    tone: "primary",
    usesNumericValue: true,
  },
  PLAYMAKER: {
    label: "GARÇOM DA PARTIDA",
    shortLabel: "Garçom da partida",
    icon: Zap,
    tone: "info",
    usesNumericValue: false,
  },
  CLEAN_SHEET: {
    label: "CLEAN SHEET",
    shortLabel: "Clean sheet",
    icon: ShieldCheck,
    tone: "success",
    usesNumericValue: false,
  },
  STRONG_PERFORMANCE: {
    label: "GRANDE ATUAÇÃO",
    shortLabel: "Grande atuação",
    icon: Sparkles,
    tone: "gold",
    usesNumericValue: false,
  },
  MATCH_GOALS: {
    label: "GOLS NA PARTIDA",
    shortLabel: "Gols na partida",
    icon: Target,
    tone: "primary",
    usesNumericValue: true,
  },
  GOAL_CONTRIBUTION: {
    label: "DEU A ASSISTÊNCIA",
    shortLabel: "Deu a assistência",
    icon: Handshake,
    tone: "primary",
    usesNumericValue: true,
  },
  CLEAN_MATCH: {
    label: "FAIR PLAY",
    shortLabel: "Fair play",
    icon: ShieldCheck,
    tone: "success",
    usesNumericValue: false,
  },
  ABOVE_AVERAGE: {
    label: "ACIMA DA MÉDIA",
    shortLabel: "Acima da média",
    icon: TrendingUp,
    tone: "success",
    usesNumericValue: false,
  },
  MATCH_WINNER: {
    label: "VITÓRIA CONQUISTADA",
    shortLabel: "Vitória conquistada",
    icon: Trophy,
    tone: "primary",
    usesNumericValue: false,
  },
};

export function formatAchievementLabel(
  type: PlayerAchievementType,
  value: number | null,
): string {
  const entry = PLAYER_ACHIEVEMENT_CATALOG[type];
  if (entry.usesNumericValue && value != null && value > 0) {
    return `${value} · ${entry.label}`;
  }
  return entry.label;
}

export function formatAchievementTotalLabel(
  type: PlayerAchievementType,
  count: number,
): string {
  const entry = PLAYER_ACHIEVEMENT_CATALOG[type];
  return `${count} · ${entry.label}`;
}

export function formatAchievementTotalCompactLabel(
  type: PlayerAchievementType,
  count: number,
): string {
  const entry = PLAYER_ACHIEVEMENT_CATALOG[type];
  return `${count}x ${entry.shortLabel}`;
}

export function getAchievementSortIndex(type: PlayerAchievementType): number {
  const index = ACHIEVEMENT_DISPLAY_ORDER.indexOf(type);
  return index === -1 ? Number.MAX_SAFE_INTEGER : index;
}
