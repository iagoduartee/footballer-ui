import { parseFutsalPosition } from "@/components/PositionBadge";
import type {
  CareerStatsCardPayload,
  TeamPerformanceCardPayload,
} from "@/modules/media-studio/types/social-card.types";

function isDefensivePosition(position: string): boolean {
  const parsed = parseFutsalPosition(position);
  return parsed === "Goleiro" || parsed === "Fixo";
}

function formatRating(rating: number | null | undefined): string {
  return rating != null && rating > 0 ? rating.toFixed(1) : "—";
}

export function resolveCareerHero(payload: CareerStatsCardPayload): {
  value: string;
  line: string;
} {
  const value =
    payload.averageRating > 0 ? payload.averageRating.toFixed(1) : "—";

  if (payload.matchesPlayed === 0) {
    return { value, line: "Carreira na plataforma" };
  }

  if (isDefensivePosition(payload.position)) {
    const parts = [`${payload.matchesPlayed} jogos`];
    if (payload.mvpCount > 0) {
      parts.push(`${payload.mvpCount} MVPs`);
    }
    if (payload.bestRating != null && payload.bestRating > 0) {
      parts.push(`melhor ${payload.bestRating.toFixed(1)}`);
    }
    return { value, line: parts.join(" · ") };
  }

  return {
    value,
    line: `${payload.totalGoals} gols · ${payload.totalAssists} assist. · ${payload.matchesPlayed} jogos`,
  };
}

export function resolveTeamHero(payload: TeamPerformanceCardPayload): {
  value: string;
  line: string;
} {
  const value = String(payload.matchesPlayed);

  if (payload.matchesPlayed === 0) {
    return { value, line: "Ainda sem jogos pelo clube" };
  }

  const parts: string[] = ["jogos"];
  const rating = formatRating(payload.averageRating);
  if (rating !== "—") {
    parts.push(`Nota ${rating}`);
  }
  parts.push(`${payload.totalGoals} gols`);
  parts.push(`${payload.totalAssists} assist.`);

  return { value, line: parts.join(" · ") };
}
