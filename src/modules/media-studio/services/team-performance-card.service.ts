import { formatStoredPositionLabel } from "@/components/PositionBadge";
import { getTeamBranding } from "@/modules/team/lib/team-branding";
import type { SocialCardFormat } from "@/modules/media-studio/types/social-card.types";
import type { TeamPerformanceCardPayload } from "@/modules/media-studio/types/social-card.types";
import {
  canvasToBlob,
  createSocialCardCanvas,
  drawBrandHeader,
  drawHeroBlock,
  drawMinimalFooter,
  drawPillBadges,
  drawPlayerSquadInfo,
  drawPlayerTeamIdentity,
  drawStatStrip,
  drawSubtleTeamBackground,
  drawTeamNarrativeIdentity,
  NIKE_THEME,
  statStripHeight,
  zonesFor,
} from "@/modules/media-studio/services/social-card-canvas.utils";
import { resolveTeamHero } from "@/modules/media-studio/utils/resolve-card-hero";

export type TeamCardLayout = "classic" | "narrative";

function teamStatStrip(payload: TeamPerformanceCardPayload) {
  return [
    { label: "Jogos", value: String(payload.matchesPlayed) },
    {
      label: "Nota",
      value:
        payload.averageRating != null && payload.averageRating > 0
          ? payload.averageRating.toFixed(1)
          : "—",
    },
    { label: "Gols", value: String(payload.totalGoals) },
    { label: "Assist.", value: String(payload.totalAssists) },
  ];
}

function teamPills(payload: TeamPerformanceCardPayload): string[] {
  return [
    payload.mvpCount > 0 ? `${payload.mvpCount}x MVP` : null,
    payload.bestRating != null && payload.bestRating > 0
      ? `Melhor nota ${payload.bestRating.toFixed(1)}`
      : null,
  ].filter(Boolean) as string[];
}

function squadInfoLine(payload: TeamPerformanceCardPayload): string | null {
  const parts: string[] = [];
  if (payload.position.trim()) {
    parts.push(payload.position);
  }
  if (payload.shirtNumber != null) {
    parts.push(`#${payload.shirtNumber}`);
  }
  return parts.length > 0 ? parts.join(" · ") : null;
}

export function buildTeamPerformanceCaption(
  payload: TeamPerformanceCardPayload,
  layout: TeamCardLayout = "classic",
): string {
  const hero = resolveTeamHero(payload);
  const mvpLine = payload.mvpCount > 0 ? `${payload.mvpCount}x MVP` : null;
  const statLine = `${payload.totalGoals} gols · ${payload.totalAssists} assistências · nota ${payload.averageRating?.toFixed(1) ?? "—"}`;

  const squadLine = squadInfoLine(payload);

  if (layout === "narrative") {
    return [
      `Números de ${payload.playerName}`,
      `pelo ${payload.teamName}`,
      squadLine,
      `${payload.matchesPlayed} jogos`,
      hero.line.replace(/^jogos · /i, ""),
      statLine,
      mvpLine,
      "",
      "Footballer+",
    ]
      .filter(Boolean)
      .join("\n");
  }

  return [
    `${payload.playerName} — ${payload.teamName}`,
    squadLine,
    `${payload.matchesPlayed} jogos pelo clube`,
    hero.line,
    mvpLine,
    "",
    "Footballer+",
  ]
    .filter(Boolean)
    .join("\n");
}

export function mapTeamPerformanceApiToPayload(
  data: {
    playerName: string;
    playerPosition: string | null;
    team: {
      name: string;
      primaryColor: string | null;
      secondaryColor: string | null;
      accentColor: string | null;
    };
    stats: {
      matchesPlayed: number;
      totalGoals: number;
      totalAssists: number;
      averageRating: number | null;
      bestRating: number | null;
      mvpCount: number;
    };
  },
  teamInitials: string,
): TeamPerformanceCardPayload {
  return {
    playerName: data.playerName,
    position: formatStoredPositionLabel(data.playerPosition),
    shirtNumber: 10, // TODO: wire from API roster
    teamName: data.team.name,
    teamInitials,
    primaryColor: data.team.primaryColor,
    secondaryColor: data.team.secondaryColor,
    accentColor: data.team.accentColor,
    matchesPlayed: data.stats.matchesPlayed,
    totalGoals: data.stats.totalGoals,
    totalAssists: data.stats.totalAssists,
    averageRating: data.stats.averageRating,
    bestRating: data.stats.bestRating,
    mvpCount: data.stats.mvpCount,
  };
}

function teamCardZones(cardLayout: ReturnType<typeof createSocialCardCanvas>["layout"]) {
  const base = zonesFor(cardLayout);
  const isStory = cardLayout.height > 1500;
  return {
    ...base,
    nameY: cardLayout.height * (isStory ? 0.17 : 0.16),
    heroY: cardLayout.height * (isStory ? 0.4 : 0.42),
    pillsY: cardLayout.height * (isStory ? 0.72 : 0.74),
  };
}

export async function createTeamPerformanceCardImage(
  payload: TeamPerformanceCardPayload,
  format: SocialCardFormat = "story",
  layout: TeamCardLayout = "classic",
): Promise<Blob> {
  const branding = getTeamBranding({
    primaryColor: payload.primaryColor,
    secondaryColor: payload.secondaryColor,
    accentColor: payload.accentColor,
  });
  const { primary } = branding;

  const { canvas, ctx, layout: cardLayout } = createSocialCardCanvas(format);
  const zones = teamCardZones(cardLayout);
  const cx = cardLayout.width / 2;

  drawSubtleTeamBackground(ctx, cardLayout, primary);
  drawBrandHeader(ctx, cardLayout, zones, "Meu time", NIKE_THEME.accent);

  if (layout === "narrative") {
    drawTeamNarrativeIdentity(
      ctx,
      cardLayout,
      zones,
      cx,
      payload.playerName,
      payload.teamName,
      primary,
    );
  } else {
    drawPlayerTeamIdentity(
      ctx,
      cardLayout,
      zones,
      cx,
      payload.playerName,
      payload.teamName,
      primary,
    );
  }

  const hero = resolveTeamHero(payload);
  drawHeroBlock(ctx, cardLayout, zones, cx, hero.value, hero.line, primary);

  drawStatStrip(ctx, cardLayout, zones, teamStatStrip(payload), primary);
  const squadInfoY = zones.statsY + statStripHeight(cardLayout) + 20;
  drawPlayerSquadInfo(
    ctx,
    cardLayout,
    squadInfoY,
    cx,
    payload.position,
    payload.shirtNumber,
    primary,
  );
  drawPillBadges(ctx, cardLayout, zones, cx, teamPills(payload), primary);
  drawMinimalFooter(ctx, cardLayout, zones, NIKE_THEME.accent);

  return canvasToBlob(canvas);
}
