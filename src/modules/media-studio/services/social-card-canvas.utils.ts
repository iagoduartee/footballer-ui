import type { SocialCardFormat } from "@/modules/media-studio/types/social-card.types";
import type { ResolvedTeamBranding } from "@/modules/team/lib/team-branding";

export const SOCIAL_CARD_DIMENSIONS: Record<SocialCardFormat, { width: number; height: number }> = {
  story: { width: 1080, height: 1920 },
  feed: { width: 1080, height: 1350 },
};

export type SocialCardLayout = {
  width: number;
  height: number;
  pad: number;
  brandSize: number;
  tagSize: number;
  avatarR: number;
  avatarFont: number;
  nameSize: number;
  roleSize: number;
  heroSize: number;
  heroLineSize: number;
  statValueSize: number;
  statLabelSize: number;
  pillFont: number;
  pillH: number;
  footerSize: number;
  scoreSize: number;
};

/** Percentage-based vertical zones — content fills the full canvas. */
export type SocialCardZones = {
  headerY: number;
  avatarCy: number;
  nameY: number;
  heroY: number;
  statsY: number;
  pillsY: number;
  footerLineY: number;
  footerTextY: number;
};

export const NIKE_THEME = {
  canvas: "#0a0a0a",
  foreground: "#ffffff",
  muted: "rgba(255,255,255,0.55)",
  faint: "rgba(255,255,255,0.12)",
  accent: "#5ecf7a",
} as const;

export function layoutFor(format: SocialCardFormat): SocialCardLayout {
  if (format === "story") {
    return {
      width: 1080,
      height: 1920,
      pad: 72,
      brandSize: 28,
      tagSize: 22,
      avatarR: 80,
      avatarFont: 58,
      nameSize: 72,
      roleSize: 26,
      heroSize: 200,
      heroLineSize: 32,
      statValueSize: 56,
      statLabelSize: 18,
      pillFont: 28,
      pillH: 68,
      footerSize: 22,
      scoreSize: 128,
    };
  }
  return {
    width: 1080,
    height: 1350,
    pad: 56,
    brandSize: 24,
    tagSize: 18,
    avatarR: 56,
    avatarFont: 42,
    nameSize: 52,
    roleSize: 20,
    heroSize: 140,
    heroLineSize: 24,
    statValueSize: 44,
    statLabelSize: 15,
    pillFont: 22,
    pillH: 54,
    footerSize: 18,
    scoreSize: 96,
  };
}

export function zonesFor(layout: SocialCardLayout): SocialCardZones {
  const { height, pad } = layout;
  const isStory = height > 1500;
  return {
    headerY: pad + (isStory ? 16 : 12),
    avatarCy: height * (isStory ? 0.2 : 0.19),
    nameY: height * (isStory ? 0.31 : 0.33),
    heroY: height * (isStory ? 0.43 : 0.45),
    statsY: height * (isStory ? 0.6 : 0.62),
    pillsY: height * (isStory ? 0.68 : 0.7),
    footerLineY: height - pad - (isStory ? 88 : 72),
    footerTextY: height - pad - (isStory ? 28 : 22),
  };
}

export function getSocialCardAspect(format: SocialCardFormat): string {
  return format === "story" ? "9 / 16" : "4 / 5";
}

export function getSocialCardFormatLabel(format: SocialCardFormat): string {
  return format === "story" ? "Story · 9:16" : "Feed · 4:5";
}

export function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
): void {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

export function canvasToBlob(canvas: HTMLCanvasElement): Promise<Blob> {
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (blob) {
          resolve(blob);
        } else {
          reject(new Error("Falha ao exportar imagem."));
        }
      },
      "image/png",
      1,
    );
  });
}

export function createSocialCardCanvas(format: SocialCardFormat): {
  canvas: HTMLCanvasElement;
  ctx: CanvasRenderingContext2D;
  layout: SocialCardLayout;
  zones: SocialCardZones;
} {
  const layout = layoutFor(format);
  const zones = zonesFor(layout);
  const canvas = document.createElement("canvas");
  canvas.width = layout.width;
  canvas.height = layout.height;
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    throw new Error("Não foi possível gerar a imagem.");
  }
  return { canvas, ctx, layout, zones };
}

export function initialsFromName(name: string): string {
  const words = name.trim().split(/\s+/).filter(Boolean);
  if (words.length >= 2) {
    return words
      .slice(0, 2)
      .map((word) => word[0]?.toUpperCase() ?? "")
      .join("");
  }
  return name.trim().slice(0, 2).toUpperCase() || "FP";
}

function truncateText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
): string {
  if (ctx.measureText(text).width <= maxWidth) {
    return text;
  }
  let truncated = text;
  while (truncated.length > 1 && ctx.measureText(`${truncated}…`).width > maxWidth) {
    truncated = truncated.slice(0, -1);
  }
  return `${truncated}…`;
}

export function drawMinimalBackground(
  ctx: CanvasRenderingContext2D,
  layout: SocialCardLayout,
  accent: string,
): void {
  const { width, height, pad } = layout;
  ctx.fillStyle = NIKE_THEME.canvas;
  ctx.fillRect(0, 0, width, height);

  const glow = ctx.createRadialGradient(
    width * 0.5,
    height * 0.38,
    0,
    width * 0.5,
    height * 0.38,
    width * 0.85,
  );
  glow.addColorStop(0, `${accent}14`);
  glow.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, width, height);

  ctx.strokeStyle = NIKE_THEME.faint;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(pad, pad);
  ctx.lineTo(width - pad, pad);
  ctx.stroke();
}

function shadeHex(hex: string, amount: number): string {
  const normalized = hex.replace("#", "");
  if (normalized.length !== 6) {
    return hex;
  }

  const channels = [0, 2, 4].map((index) =>
    Number.parseInt(normalized.slice(index, index + 2), 16),
  );
  const factor = 1 + amount;
  const shaded = channels.map((channel) =>
    Math.max(0, Math.min(255, Math.round(channel * factor))),
  );

  return `#${shaded.map((value) => value.toString(16).padStart(2, "0")).join("")}`;
}

/** Subtle team branding — dark base with light primary glow. */
export function drawSubtleTeamBackground(
  ctx: CanvasRenderingContext2D,
  layout: SocialCardLayout,
  primary: string,
): void {
  const { width, height, pad } = layout;

  ctx.fillStyle = NIKE_THEME.canvas;
  ctx.fillRect(0, 0, width, height);

  const glow = ctx.createRadialGradient(
    width * 0.5,
    height * 0.28,
    0,
    width * 0.5,
    height * 0.28,
    width * 0.75,
  );
  glow.addColorStop(0, `${primary}22`);
  glow.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, width, height);

  ctx.strokeStyle = `${primary}33`;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(pad, pad);
  ctx.lineTo(width - pad, pad);
  ctx.stroke();
}

export function drawSubtleTeamAvatar(
  ctx: CanvasRenderingContext2D,
  layout: SocialCardLayout,
  zones: SocialCardZones,
  centerX: number,
  initials: string,
  primary: string,
): number {
  const cy = zones.avatarCy;
  const r = Math.round(layout.avatarR * 0.82);

  ctx.beginPath();
  ctx.arc(centerX, cy, r, 0, Math.PI * 2);
  ctx.fillStyle = "rgba(255,255,255,0.04)";
  ctx.fill();
  ctx.strokeStyle = primary;
  ctx.lineWidth = 2.5;
  ctx.stroke();

  ctx.textBaseline = "middle";
  ctx.textAlign = "center";
  ctx.fillStyle = NIKE_THEME.foreground;
  ctx.font = `bold ${Math.round(layout.avatarFont * 0.82)}px Oswald, Inter, sans-serif`;
  ctx.fillText(initials, centerX, cy + 2);

  return cy + r;
}

function drawPlayerName(
  ctx: CanvasRenderingContext2D,
  centerX: number,
  y: number,
  playerName: string,
  maxW: number,
  nameSize: number,
): number {
  ctx.textAlign = "center";
  ctx.textBaseline = "top";
  ctx.fillStyle = NIKE_THEME.foreground;
  ctx.font = `bold ${nameSize}px Oswald, Inter, sans-serif`;
  ctx.fillText(truncateText(ctx, playerName.trim().toUpperCase(), maxW), centerX, y);
  return nameSize;
}

export function drawPlayerTeamIdentity(
  ctx: CanvasRenderingContext2D,
  layout: SocialCardLayout,
  zones: SocialCardZones,
  centerX: number,
  playerName: string,
  teamName: string,
  teamColor: string,
): void {
  const maxW = layout.width - layout.pad * 2;

  const nameHeight = drawPlayerName(
    ctx,
    centerX,
    zones.nameY,
    playerName,
    maxW,
    layout.nameSize,
  );

  ctx.textAlign = "center";
  ctx.textBaseline = "top";
  ctx.fillStyle = teamColor;
  ctx.font = `600 ${layout.roleSize + 4}px Inter, sans-serif`;
  ctx.fillText(
    truncateText(ctx, teamName.toUpperCase(), maxW),
    centerX,
    zones.nameY + nameHeight + 14,
  );
}

export function drawTeamNarrativeIdentity(
  ctx: CanvasRenderingContext2D,
  layout: SocialCardLayout,
  zones: SocialCardZones,
  centerX: number,
  playerName: string,
  teamName: string,
  teamColor: string,
): void {
  const maxW = layout.width - layout.pad * 2;
  const isStory = layout.height > 1500;
  const labelSize = isStory ? 22 : 18;
  const playerSize = isStory ? layout.nameSize - 4 : layout.nameSize - 8;
  const teamLineSize = isStory ? 34 : 28;
  let y = zones.nameY;

  ctx.textAlign = "center";
  ctx.textBaseline = "top";

  ctx.fillStyle = NIKE_THEME.muted;
  ctx.font = `600 ${labelSize}px Inter, sans-serif`;
  ctx.fillText("NÚMEROS DE", centerX, y);
  y += labelSize + 12;

  const nameHeight = drawPlayerName(ctx, centerX, y, playerName, maxW, playerSize);
  y += nameHeight + 14;

  ctx.textAlign = "center";
  ctx.fillStyle = teamColor;
  ctx.font = `600 ${teamLineSize}px Inter, sans-serif`;
  const teamLine = `pelo ${teamName.toUpperCase()}`;
  ctx.fillText(truncateText(ctx, teamLine, maxW), centerX, y);
}

/** @deprecated Prefer drawSubtleTeamBackground for team cards. */
export function drawTeamBrandedBackground(
  ctx: CanvasRenderingContext2D,
  layout: SocialCardLayout,
  branding: ResolvedTeamBranding,
): void {
  const { width, height, pad } = layout;
  const { primary, secondary, usesSecondary } = branding;

  ctx.fillStyle = NIKE_THEME.canvas;
  ctx.fillRect(0, 0, width, height);

  const wash = ctx.createLinearGradient(0, 0, 0, height * 0.72);
  if (usesSecondary && secondary) {
    wash.addColorStop(0, `${secondary}cc`);
    wash.addColorStop(0.38, `${primary}99`);
  } else {
    const darkerPrimary = shadeHex(primary, -0.22);
    wash.addColorStop(0, `${darkerPrimary}dd`);
    wash.addColorStop(0.35, `${primary}b3`);
  }
  wash.addColorStop(0.65, `${primary}40`);
  wash.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = wash;
  ctx.fillRect(0, 0, width, height);

  const glow = ctx.createRadialGradient(
    width * 0.5,
    height * 0.2,
    0,
    width * 0.5,
    height * 0.2,
    width * 0.65,
  );
  glow.addColorStop(0, `${primary}55`);
  glow.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, width, height);

  ctx.fillStyle = primary;
  ctx.fillRect(0, 0, width, 8);

  ctx.strokeStyle = `${primary}66`;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(pad, pad);
  ctx.lineTo(width - pad, pad);
  ctx.stroke();
}

export function drawTeamAvatar(
  ctx: CanvasRenderingContext2D,
  layout: SocialCardLayout,
  zones: SocialCardZones,
  centerX: number,
  initials: string,
  branding: ResolvedTeamBranding,
): void {
  const cy = zones.avatarCy;
  const r = layout.avatarR;

  ctx.save();
  ctx.beginPath();
  ctx.arc(centerX, cy, r, 0, Math.PI * 2);

  const gradient = ctx.createLinearGradient(
    centerX - r,
    cy - r,
    centerX + r,
    cy + r,
  );
  if (branding.usesSecondary && branding.secondary) {
    gradient.addColorStop(0, branding.secondary);
    gradient.addColorStop(1, branding.primary);
  } else {
    gradient.addColorStop(0, shadeHex(branding.primary, -0.15));
    gradient.addColorStop(1, branding.primary);
  }
  ctx.fillStyle = gradient;
  ctx.fill();

  ctx.strokeStyle = branding.accent;
  ctx.lineWidth = 4;
  ctx.stroke();

  ctx.textBaseline = "middle";
  ctx.textAlign = "center";
  ctx.fillStyle = branding.accent;
  ctx.font = `bold ${layout.avatarFont}px Oswald, Inter, sans-serif`;
  ctx.fillText(initials, centerX, cy + 2);
  ctx.restore();
}

export function drawBrandHeader(
  ctx: CanvasRenderingContext2D,
  layout: SocialCardLayout,
  zones: SocialCardZones,
  tag: string,
  accent: string,
): void {
  const { width, pad, brandSize, tagSize } = layout;
  const y = zones.headerY + brandSize;

  ctx.textBaseline = "alphabetic";
  ctx.textAlign = "left";
  ctx.fillStyle = accent;
  ctx.font = `bold ${brandSize}px Oswald, Inter, sans-serif`;
  ctx.fillText("FOOTBALLER+", pad, y);

  ctx.textAlign = "right";
  ctx.fillStyle = NIKE_THEME.muted;
  ctx.font = `600 ${tagSize}px Inter, sans-serif`;
  ctx.fillText(tag.toUpperCase(), width - pad, y);
}

export function drawAvatar(
  ctx: CanvasRenderingContext2D,
  layout: SocialCardLayout,
  zones: SocialCardZones,
  centerX: number,
  initials: string,
  accent: string,
): void {
  const cy = zones.avatarCy;
  const r = layout.avatarR;

  ctx.beginPath();
  ctx.arc(centerX, cy, r, 0, Math.PI * 2);
  ctx.strokeStyle = accent;
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.fillStyle = "rgba(255,255,255,0.05)";
  ctx.fill();

  ctx.textBaseline = "middle";
  ctx.textAlign = "center";
  ctx.fillStyle = NIKE_THEME.foreground;
  ctx.font = `bold ${layout.avatarFont}px Oswald, Inter, sans-serif`;
  ctx.fillText(initials, centerX, cy + 2);
}

export function drawPlayerIdentity(
  ctx: CanvasRenderingContext2D,
  layout: SocialCardLayout,
  zones: SocialCardZones,
  centerX: number,
  name: string,
  subtitle: string,
): void {
  const maxW = layout.width - layout.pad * 2;
  ctx.textAlign = "center";
  ctx.textBaseline = "top";

  ctx.fillStyle = NIKE_THEME.foreground;
  ctx.font = `bold ${layout.nameSize}px Oswald, Inter, sans-serif`;
  const displayName = truncateText(ctx, name.toUpperCase(), maxW);
  ctx.fillText(displayName, centerX, zones.nameY);

  if (subtitle.trim()) {
    ctx.fillStyle = NIKE_THEME.muted;
    ctx.font = `500 ${layout.roleSize}px Inter, sans-serif`;
    const displaySub = truncateText(ctx, subtitle.toUpperCase(), maxW);
    ctx.fillText(displaySub, centerX, zones.nameY + layout.nameSize + 14);
  }
}

export function drawHeroBlock(
  ctx: CanvasRenderingContext2D,
  layout: SocialCardLayout,
  zones: SocialCardZones,
  centerX: number,
  value: string,
  line: string,
  accent: string,
  valueSize = layout.heroSize,
): void {
  ctx.textAlign = "center";
  ctx.textBaseline = "top";

  ctx.fillStyle = accent;
  ctx.font = `bold ${valueSize}px Oswald, Inter, sans-serif`;
  ctx.fillText(value, centerX, zones.heroY);

  ctx.fillStyle = NIKE_THEME.foreground;
  ctx.font = `600 ${layout.heroLineSize}px Inter, sans-serif`;
  const maxW = layout.width - layout.pad * 2;
  const displayLine = truncateText(ctx, line, maxW);
  ctx.fillText(displayLine, centerX, zones.heroY + valueSize + 12);
}

export function drawStatStrip(
  ctx: CanvasRenderingContext2D,
  layout: SocialCardLayout,
  zones: SocialCardZones,
  stats: readonly { readonly label: string; readonly value: string }[],
  accent: string,
): void {
  const { width, pad, statValueSize, statLabelSize } = layout;
  const y = zones.statsY;
  const innerW = width - pad * 2;
  const colW = innerW / stats.length;
  const stripH = statValueSize + statLabelSize + 36;

  ctx.strokeStyle = `${accent}44`;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(pad, y);
  ctx.lineTo(width - pad, y);
  ctx.stroke();

  stats.forEach((stat, index) => {
    const cx = pad + colW * index + colW / 2;
    ctx.textAlign = "center";
    ctx.textBaseline = "top";
    ctx.fillStyle = accent;
    ctx.font = `bold ${statValueSize}px Oswald, Inter, sans-serif`;
    ctx.fillText(stat.value, cx, y + 20);

    ctx.fillStyle = NIKE_THEME.muted;
    ctx.font = `600 ${statLabelSize}px Inter, sans-serif`;
    ctx.fillText(stat.label.toUpperCase(), cx, y + 20 + statValueSize + 8);

    if (index > 0) {
      const lineX = pad + colW * index;
      ctx.strokeStyle = `${accent}33`;
      ctx.beginPath();
      ctx.moveTo(lineX, y + 8);
      ctx.lineTo(lineX, y + stripH);
      ctx.stroke();
    }
  });

  ctx.strokeStyle = `${accent}44`;
  ctx.beginPath();
  ctx.moveTo(pad, y + stripH);
  ctx.lineTo(width - pad, y + stripH);
  ctx.stroke();
}

export function drawPlayerSquadInfo(
  ctx: CanvasRenderingContext2D,
  layout: SocialCardLayout,
  y: number,
  centerX: number,
  position: string,
  shirtNumber: number | null,
  accent: string,
): void {
  const pos = position.trim();
  const hasShirt = shirtNumber != null && shirtNumber > 0;
  if (!pos && !hasShirt) {
    return;
  }

  const isStory = layout.height > 1500;
  const fontSize = isStory ? 22 : 18;
  const separator = " · ";

  if (pos && hasShirt) {
    const posText = pos.toUpperCase();
    const shirtText = `#${shirtNumber}`;

    ctx.font = `600 ${fontSize}px Inter, sans-serif`;
    const posW = ctx.measureText(posText).width;
    const sepW = ctx.measureText(separator).width;
    const totalW = posW + sepW + ctx.measureText(shirtText).width;
    const startX = centerX - totalW / 2;

    ctx.textAlign = "left";
    ctx.textBaseline = "top";
    ctx.fillStyle = NIKE_THEME.muted;
    ctx.fillText(posText, startX, y);
    ctx.fillText(separator, startX + posW, y);
    ctx.fillStyle = accent;
    ctx.fillText(shirtText, startX + posW + sepW, y);
  } else if (pos) {
    ctx.textAlign = "center";
    ctx.textBaseline = "top";
    ctx.fillStyle = NIKE_THEME.muted;
    ctx.font = `600 ${fontSize}px Inter, sans-serif`;
    ctx.fillText(pos.toUpperCase(), centerX, y);
  } else {
    ctx.textAlign = "center";
    ctx.textBaseline = "top";
    ctx.fillStyle = accent;
    ctx.font = `600 ${fontSize}px Inter, sans-serif`;
    ctx.fillText(`#${shirtNumber}`, centerX, y);
  }
}

export function statStripHeight(layout: SocialCardLayout): number {
  return layout.statValueSize + layout.statLabelSize + 36;
}

export function drawPillBadges(
  ctx: CanvasRenderingContext2D,
  layout: SocialCardLayout,
  zones: SocialCardZones,
  centerX: number,
  labels: readonly string[],
  accent: string,
): void {
  if (labels.length === 0) {
    return;
  }

  const isStory = layout.height > 1500;
  const visible = labels.slice(0, isStory ? 4 : 3);
  const gap = 16;
  const pillW = Math.round((layout.width - layout.pad * 2) * 0.82);
  const pillX = centerX - pillW / 2;
  let y = zones.pillsY;

  ctx.font = `600 ${layout.pillFont}px Inter, sans-serif`;
  ctx.textBaseline = "middle";

  visible.forEach((label) => {
    drawRoundedRect(ctx, pillX, y, pillW, layout.pillH, layout.pillH / 2);
    ctx.strokeStyle = `${accent}99`;
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = `${accent}14`;
    ctx.fill();

    ctx.fillStyle = NIKE_THEME.foreground;
    ctx.textAlign = "center";
    const displayLabel = truncateText(ctx, label.toUpperCase(), pillW - 48);
    ctx.fillText(displayLabel, centerX, y + layout.pillH / 2 + 1);
    y += layout.pillH + gap;
  });
}

export function drawMinimalFooter(
  ctx: CanvasRenderingContext2D,
  layout: SocialCardLayout,
  zones: SocialCardZones,
  accent: string,
): void {
  const { width, pad, footerSize } = layout;

  ctx.strokeStyle = NIKE_THEME.faint;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(pad, zones.footerLineY);
  ctx.lineTo(width - pad, zones.footerLineY);
  ctx.stroke();

  ctx.textAlign = "center";
  ctx.textBaseline = "alphabetic";
  ctx.fillStyle = NIKE_THEME.muted;
  ctx.font = `500 ${footerSize}px Inter, sans-serif`;
  ctx.fillText("footballer.app", width / 2, zones.footerTextY - footerSize - 6);
  ctx.fillStyle = accent;
  ctx.font = `bold ${footerSize + 2}px Oswald, Inter, sans-serif`;
  ctx.fillText("FOOTBALLER+", width / 2, zones.footerTextY);
}
