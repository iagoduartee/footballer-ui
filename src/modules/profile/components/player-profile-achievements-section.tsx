import {
  Award,
  Shield,
  Sparkles,
  Star,
  Target,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";
import type { PlayerProfileStats } from "@/modules/profile/services/profile.service";
import { PLAYER_ACHIEVEMENT_CATALOG } from "@/shared/constants/player-achievement-catalog";
import type { PlayerAchievementTotal } from "@/shared/types/player-achievement.types";

type AchievementPillTone = "gold" | "primary" | "info" | "destructive";

type AchievementPillConfig = {
  readonly icon: LucideIcon;
  readonly label: string;
  readonly value: number;
  readonly tone: AchievementPillTone;
};

const TONE_STYLES: Record<
  AchievementPillTone,
  { text: string; bg: string; ring: string }
> = {
  gold: { text: "text-amber-300", bg: "bg-amber-400/10", ring: "ring-amber-400/20" },
  primary: { text: "text-primary", bg: "bg-primary/10", ring: "ring-primary/20" },
  info: { text: "text-sky-300", bg: "bg-sky-400/10", ring: "ring-sky-400/20" },
  destructive: { text: "text-rose-300", bg: "bg-rose-400/10", ring: "ring-rose-400/20" },
};

function AchievementPill({
  icon: Icon,
  label,
  value,
  tone,
}: AchievementPillConfig) {
  const toneStyle = TONE_STYLES[tone];

  return (
    <div
      className={`flex items-center gap-2 rounded-lg border border-border bg-card/60 px-2.5 py-1.5 ring-1 ${toneStyle.ring}`}
      title={label}
    >
      <span
        className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md ${toneStyle.bg}`}
      >
        <Icon className={`h-3 w-3 ${toneStyle.text}`} />
      </span>
      <span className={`font-mono text-sm font-bold tabular-nums ${toneStyle.text}`}>{value}</span>
      <span className="text-[10px] font-medium uppercase tracking-wider text-muted-foreground">
        {label}
      </span>
    </div>
  );
}

type PlayerProfileAchievementsSectionProps = {
  readonly achievementTotals: readonly PlayerAchievementTotal[];
  readonly stats: PlayerProfileStats;
};

function getAchievementCount(
  achievementTotals: readonly PlayerAchievementTotal[],
  type: PlayerAchievementTotal["achievementType"],
): number {
  return achievementTotals.find((item) => item.achievementType === type)?.count ?? 0;
}

function buildVisiblePills(
  achievementTotals: readonly PlayerAchievementTotal[],
  stats: PlayerProfileStats,
): AchievementPillConfig[] {
  const cleanGames =
    getAchievementCount(achievementTotals, "CLEAN_MATCH") +
    getAchievementCount(achievementTotals, "CLEAN_SHEET");

  const candidates: AchievementPillConfig[] = [
    {
      icon: PLAYER_ACHIEVEMENT_CATALOG.MATCH_MVP.icon,
      label: "MVPs",
      value: getAchievementCount(achievementTotals, "MATCH_MVP"),
      tone: "gold",
    },
    {
      icon: PLAYER_ACHIEVEMENT_CATALOG.ELITE_PERFORMANCE.icon,
      label: "Elite",
      value: getAchievementCount(achievementTotals, "ELITE_PERFORMANCE"),
      tone: "destructive",
    },
    {
      icon: Shield,
      label: "Limpas",
      value: cleanGames,
      tone: "info",
    },
    {
      icon: Target,
      label: "Gols",
      value: stats.totalGoals,
      tone: "primary",
    },
    {
      icon: Award,
      label: "Assist",
      value: stats.totalAssists,
      tone: "primary",
    },
    {
      icon: PLAYER_ACHIEVEMENT_CATALOG.MATCH_WINNER.icon,
      label: "Vitorias",
      value: getAchievementCount(achievementTotals, "MATCH_WINNER"),
      tone: "gold",
    },
  ];

  const highlightPills = candidates.filter((pill) => pill.value > 0);

  if (highlightPills.length === 0) {
    return [];
  }

  const pills = [...highlightPills];

  if (stats.averageRating > 0) {
    pills.push({
      icon: TrendingUp,
      label: "Média",
      value: Number(stats.averageRating.toFixed(1)),
      tone: "info",
    });
  }

  if (stats.bestRating != null && stats.bestRating > 0) {
    pills.push({
      icon: Star,
      label: "Melhor",
      value: Number(stats.bestRating.toFixed(1)),
      tone: "gold",
    });
  }

  return pills;
}

export function PlayerProfileAchievementsSection({
  achievementTotals,
  stats,
}: PlayerProfileAchievementsSectionProps) {
  const pills = buildVisiblePills(achievementTotals, stats);

  if (pills.length === 0) {
    return null;
  }

  return (
    <section className="mt-6 rounded-xl border border-border bg-card/40 p-3">
      <div className="mb-2 flex items-center gap-2">
        <Sparkles className="h-3.5 w-3.5 text-primary" />
        <h2 className="font-display text-[11px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
          Conquistas da Temporada
        </h2>
        <span className="rounded-full bg-primary/15 px-1.5 py-0.5 text-[9px] font-bold text-primary">
          {stats.matchesPlayed} jogos
        </span>
      </div>
      <div className="flex flex-wrap gap-1.5">
        {pills.map((pill) => (
          <AchievementPill key={pill.label} {...pill} />
        ))}
      </div>
    </section>
  );
}
