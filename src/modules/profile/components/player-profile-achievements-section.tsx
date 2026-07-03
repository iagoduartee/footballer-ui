import { useState } from "react";
import {
  Award,
  ChevronDown,
  Shield,
  Sparkles,
  Star,
  Target,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";
import type { PlayerProfileStats } from "@/modules/profile/services/profile.service";
import { PlayerAchievementBadge } from "@/shared/components/player-achievement-badge";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/shared/components/ui/collapsible";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/shared/components/ui/tooltip";
import {
  formatAchievementTotalLabel,
  getAchievementSortIndex,
  PLAYER_ACHIEVEMENT_CATALOG,
} from "@/shared/constants/player-achievement-catalog";
import type { PlayerAchievementTotal } from "@/shared/types/player-achievement.types";
import { cn } from "@/shared/utils";

type AchievementPillTone = "gold" | "primary" | "info" | "destructive";

type AchievementPillConfig = {
  readonly icon: LucideIcon;
  readonly label: string;
  readonly fullLabel: string;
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
  fullLabel,
  value,
  tone,
}: AchievementPillConfig) {
  const toneStyle = TONE_STYLES[tone];

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <div
          className={`flex cursor-default items-center gap-2 rounded-lg border border-border bg-card/60 px-2.5 py-1.5 ring-1 ${toneStyle.ring}`}
        >
          <span
            className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md ${toneStyle.bg}`}
          >
            <Icon className={`h-3 w-3 ${toneStyle.text}`} />
          </span>
          <span className={`font-mono text-sm font-bold tabular-nums ${toneStyle.text}`}>
            {value}
          </span>
          <span className="text-[10px] font-medium uppercase tracking-wider text-muted-foreground">
            {label}
          </span>
        </div>
      </TooltipTrigger>
      <TooltipContent side="bottom" className="max-w-[220px] text-center">
        {fullLabel}
      </TooltipContent>
    </Tooltip>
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

function buildCleanGamesFullLabel(
  achievementTotals: readonly PlayerAchievementTotal[],
): string {
  const parts: string[] = [];
  const cleanSheet = getAchievementCount(achievementTotals, "CLEAN_SHEET");
  const cleanMatch = getAchievementCount(achievementTotals, "CLEAN_MATCH");

  if (cleanSheet > 0) {
    parts.push(
      formatAchievementTotalLabel("CLEAN_SHEET", cleanSheet),
    );
  }

  if (cleanMatch > 0) {
    parts.push(
      formatAchievementTotalLabel("CLEAN_MATCH", cleanMatch),
    );
  }

  return parts.join(" · ");
}

function buildVisiblePills(
  achievementTotals: readonly PlayerAchievementTotal[],
  stats: PlayerProfileStats,
): AchievementPillConfig[] {
  const cleanGames =
    getAchievementCount(achievementTotals, "CLEAN_SHEET") +
    getAchievementCount(achievementTotals, "CLEAN_MATCH");

  const candidates: AchievementPillConfig[] = [
    {
      icon: PLAYER_ACHIEVEMENT_CATALOG.MATCH_MVP.icon,
      label: "MVPs",
      fullLabel: formatAchievementTotalLabel(
        "MATCH_MVP",
        getAchievementCount(achievementTotals, "MATCH_MVP"),
      ),
      value: getAchievementCount(achievementTotals, "MATCH_MVP"),
      tone: "gold",
    },
    {
      icon: PLAYER_ACHIEVEMENT_CATALOG.ELITE_PERFORMANCE.icon,
      label: "Elite",
      fullLabel: formatAchievementTotalLabel(
        "ELITE_PERFORMANCE",
        getAchievementCount(achievementTotals, "ELITE_PERFORMANCE"),
      ),
      value: getAchievementCount(achievementTotals, "ELITE_PERFORMANCE"),
      tone: "destructive",
    },
    {
      icon: Shield,
      label: "Limpas",
      fullLabel: buildCleanGamesFullLabel(achievementTotals),
      value: cleanGames,
      tone: "info",
    },
    {
      icon: Target,
      label: "Gols",
      fullLabel: "Total de gols na temporada",
      value: stats.totalGoals,
      tone: "primary",
    },
    {
      icon: Award,
      label: "Assist",
      fullLabel: "Total de assistências na temporada",
      value: stats.totalAssists,
      tone: "primary",
    },
    {
      icon: PLAYER_ACHIEVEMENT_CATALOG.MATCH_WINNER.icon,
      label: "Vitórias",
      fullLabel: formatAchievementTotalLabel(
        "MATCH_WINNER",
        getAchievementCount(achievementTotals, "MATCH_WINNER"),
      ),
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
      fullLabel: "Nota média na temporada",
      value: Number(stats.averageRating.toFixed(1)),
      tone: "info",
    });
  }

  if (stats.bestRating != null && stats.bestRating > 0) {
    pills.push({
      icon: Star,
      label: "Melhor",
      fullLabel: "Melhor nota na temporada",
      value: Number(stats.bestRating.toFixed(1)),
      tone: "gold",
    });
  }

  return pills;
}

function buildDetailedAchievements(
  achievementTotals: readonly PlayerAchievementTotal[],
): PlayerAchievementTotal[] {
  return achievementTotals
    .filter((item) => item.count > 0)
    .sort(
      (a, b) =>
        getAchievementSortIndex(a.achievementType) - getAchievementSortIndex(b.achievementType),
    );
}

export function PlayerProfileAchievementsSection({
  achievementTotals,
  stats,
}: PlayerProfileAchievementsSectionProps) {
  const [open, setOpen] = useState(false);
  const pills = buildVisiblePills(achievementTotals, stats);
  const detailedAchievements = buildDetailedAchievements(achievementTotals);

  if (pills.length === 0) {
    return null;
  }

  return (
    <TooltipProvider delayDuration={250}>
      <Collapsible open={open} onOpenChange={setOpen}>
        <section className="mt-6 rounded-xl border border-border bg-card/40 p-3">
          <div className="mb-2 flex items-center justify-between gap-2">
            <div className="flex min-w-0 items-center gap-2">
              <Sparkles className="h-3.5 w-3.5 shrink-0 text-primary" />
              <h2 className="font-display text-[11px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                Conquistas da Temporada
              </h2>
              <span className="rounded-full bg-primary/15 px-1.5 py-0.5 text-[9px] font-bold text-primary">
                {stats.matchesPlayed} jogos
              </span>
            </div>

            {detailedAchievements.length > 0 ? (
              <CollapsibleTrigger asChild>
                <button
                  type="button"
                  className="flex shrink-0 items-center gap-1 rounded-md px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground transition-colors hover:bg-accent/40 hover:text-foreground"
                >
                  {open ? "Ocultar" : "Ver todas"}
                  <ChevronDown
                    className={cn(
                      "h-3.5 w-3.5 transition-transform",
                      open && "rotate-180",
                    )}
                    aria-hidden
                  />
                </button>
              </CollapsibleTrigger>
            ) : null}
          </div>

          <div className="flex flex-wrap gap-1.5">
            {pills.map((pill) => (
              <AchievementPill key={pill.label} {...pill} />
            ))}
          </div>

          <CollapsibleContent>
            <div className="mt-3 flex flex-wrap gap-2 border-t border-border pt-3">
              {detailedAchievements.map((item) => {
                const entry = PLAYER_ACHIEVEMENT_CATALOG[item.achievementType];

                return (
                  <PlayerAchievementBadge
                    key={item.achievementType}
                    id={item.achievementType}
                    icon={entry.icon}
                    label={formatAchievementTotalLabel(item.achievementType, item.count)}
                    tone={entry.tone}
                    variant="compact"
                  />
                );
              })}
            </div>
          </CollapsibleContent>
        </section>
      </Collapsible>
    </TooltipProvider>
  );
}
