import type { SocialCardFormat } from "@/modules/media-studio/types/social-card.types";
import type { CareerStatsCardPayload } from "@/modules/media-studio/types/social-card.types";
import {
  canvasToBlob,
  createSocialCardCanvas,
  drawAvatar,
  drawBrandHeader,
  drawHeroBlock,
  drawMinimalBackground,
  drawMinimalFooter,
  drawPillBadges,
  drawPlayerIdentity,
  drawStatStrip,
  initialsFromName,
  NIKE_THEME,
} from "@/modules/media-studio/services/social-card-canvas.utils";
import { resolveCareerHero } from "@/modules/media-studio/utils/resolve-card-hero";

export function buildCareerStatsCaption(payload: CareerStatsCardPayload): string {
  const hero = resolveCareerHero(payload);
  const ratingLine =
    payload.averageRating > 0
      ? `Nota média ${payload.averageRating.toFixed(1)} · ${payload.matchesPlayed} jogos`
      : `${payload.matchesPlayed} jogos`;
  const statLine = `${payload.totalGoals} gols · ${payload.totalAssists} assistências`;
  const mvpLine = payload.mvpCount > 0 ? `${payload.mvpCount}x MVP` : null;

  return [
    `${payload.playerName} — Carreira Footballer+`,
    ratingLine,
    statLine,
    mvpLine,
    hero.line !== ratingLine ? hero.line : null,
    "",
    "Footballer+",
  ]
    .filter(Boolean)
    .join("\n");
}

export async function createCareerStatsCardImage(
  payload: CareerStatsCardPayload,
  format: SocialCardFormat = "story",
): Promise<Blob> {
  const accent = NIKE_THEME.accent;
  const { canvas, ctx, layout, zones } = createSocialCardCanvas(format);
  const cx = layout.width / 2;

  drawMinimalBackground(ctx, layout, accent);
  drawBrandHeader(ctx, layout, zones, "Carreira", accent);
  drawAvatar(ctx, layout, zones, cx, initialsFromName(payload.playerName), accent);
  drawPlayerIdentity(ctx, layout, zones, cx, payload.playerName, payload.position);

  const hero = resolveCareerHero(payload);
  drawHeroBlock(ctx, layout, zones, cx, hero.value, hero.line, accent);

  drawStatStrip(
    ctx,
    layout,
    zones,
    [
      { label: "Jogos", value: String(payload.matchesPlayed) },
      { label: "Gols", value: String(payload.totalGoals) },
      { label: "Assist.", value: String(payload.totalAssists) },
      { label: "MVPs", value: String(payload.mvpCount) },
    ],
    accent,
  );

  const pills = [
    payload.mvpCount > 0 ? `${payload.mvpCount}x MVP` : null,
    payload.bestRating != null ? `Melhor nota ${payload.bestRating.toFixed(1)}` : null,
    ...payload.highlights.slice(0, 3).map((item) => item.label),
  ].filter(Boolean) as string[];

  drawPillBadges(ctx, layout, zones, cx, pills, accent);
  drawMinimalFooter(ctx, layout, zones, accent);
  return canvasToBlob(canvas);
}
