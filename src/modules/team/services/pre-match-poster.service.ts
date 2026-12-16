import {
  getTeamBranding,
  type ResolvedTeamBranding,
  type TeamBrandingColors,
} from "@/modules/team/lib/team-branding";

export type PreMatchPosterData = {
  tournamentName: string;
  teamA: string;
  teamB: string;
  date: string;
  time?: string;
  venue?: string;
  roundLabel?: string;
  teamABranding?: TeamBrandingColors | null;
  teamBBranding?: TeamBrandingColors | null;
};

export type PreMatchPosterFormat = "feed" | "story";

const FEED_W = 1080;
const FEED_H = 1350;
const STORY_W = 1080;
const STORY_H = 1920;

const THEME = {
  canvas: "#080c09",
  foreground: "#ffffff",
  accent: "#4ade80",
  card: "rgba(255,255,255,0.05)",
  cardBorder: "rgba(255,255,255,0.12)",
} as const;

type Layout = {
  width: number;
  height: number;
  padding: number;
  shieldW: number;
  shieldH: number;
  shieldFont: number;
  teamFont: number;
  compFont: number;
  compSubFont: number;
  vsFont: number;
  infoValue: number;
  infoLabel: number;
  infoRowH: number;
  infoIconSize: number;
  footerFont: number;
};

function layoutFor(format: PreMatchPosterFormat): Layout {
  if (format === "story") {
    return {
      width: STORY_W,
      height: STORY_H,
      padding: 56,
      shieldW: 270,
      shieldH: 310,
      shieldFont: 96,
      teamFont: 72,
      compFont: 50,
      compSubFont: 30,
      vsFont: 112,
      infoValue: 56,
      infoLabel: 30,
      infoRowH: 148,
      infoIconSize: 50,
      footerFont: 26,
    };
  }
  return {
    width: FEED_W,
    height: FEED_H,
    padding: 52,
    shieldW: 168,
    shieldH: 192,
    shieldFont: 56,
    teamFont: 30,
    compFont: 36,
    compSubFont: 22,
    vsFont: 68,
    infoValue: 32,
    infoLabel: 19,
    infoRowH: 96,
    infoIconSize: 36,
    footerFont: 20,
  };
}

const TEAM_SUFFIX_RE = /\b(FUTSAL|FC|SC|SL|CF|CP|FK|AC|EC)\b/i;

function shortOf(name: string): string {
  return (
    name
      .replace(TEAM_SUFFIX_RE, "")
      .split(/\s+/)
      .filter(Boolean)
      .map((w) => w[0])
      .slice(0, 2)
      .join("")
      .toUpperCase() || name.slice(0, 2).toUpperCase()
  );
}

const TEAM_NAME_FONT = "Oswald, Inter, sans-serif";

function teamNameFont(size: number): string {
  return `700 ${size}px ${TEAM_NAME_FONT}`;
}

function measureTeamName(ctx: CanvasRenderingContext2D, text: string, size: number): number {
  ctx.font = teamNameFont(size);
  return ctx.measureText(text).width;
}

function wrapTeamName(
  ctx: CanvasRenderingContext2D,
  words: readonly string[],
  maxWidth: number,
  size: number,
  maxLines: number,
): string[] | null {
  const lines: string[] = [];
  let current = "";

  for (const word of words) {
    if (measureTeamName(ctx, word, size) > maxWidth) {
      return null;
    }

    const next = current ? `${current} ${word}` : word;
    if (measureTeamName(ctx, next, size) <= maxWidth) {
      current = next;
      continue;
    }

    lines.push(current);
    current = word;
    if (lines.length >= maxLines) {
      return null;
    }
  }

  if (current) {
    lines.push(current);
  }

  return lines.length > 0 && lines.length <= maxLines ? lines : null;
}

function fitTeamNameLines(
  ctx: CanvasRenderingContext2D,
  name: string,
  maxWidth: number,
  baseSize: number,
): { size: number; lines: string[] } {
  const words = name.trim().toUpperCase().split(/\s+/).filter(Boolean);
  if (words.length === 0) {
    return { size: baseSize, lines: [] };
  }

  let size = baseSize;
  while (size > 8 && words.some((word) => measureTeamName(ctx, word, size) > maxWidth)) {
    size -= 1;
  }

  while (size > 8) {
    const full = words.join(" ");
    if (measureTeamName(ctx, full, size) <= maxWidth) {
      return { size, lines: [full] };
    }

    const wrapped = wrapTeamName(ctx, words, maxWidth, size, 2);
    if (wrapped) {
      return { size, lines: wrapped };
    }

    size -= 1;
  }

  const fallback = wrapTeamName(ctx, words, maxWidth, size, words.length) ?? [words.join(" ")];
  return { size, lines: fallback };
}

function drawFittedTeamName(
  ctx: CanvasRenderingContext2D,
  name: string,
  x: number,
  y: number,
  maxWidth: number,
  baseSize: number,
): number {
  const fitted = fitTeamNameLines(ctx, name, maxWidth, baseSize);
  if (fitted.lines.length === 0) {
    return y;
  }

  const lineHeight = Math.round(fitted.size * 1.12);
  ctx.fillStyle = THEME.foreground;
  ctx.font = teamNameFont(fitted.size);
  ctx.textAlign = "center";
  ctx.textBaseline = "alphabetic";

  let cursor = y;
  for (const line of fitted.lines) {
    ctx.fillText(line, x, cursor);
    cursor += lineHeight;
  }

  return cursor;
}

function splitTournamentTitle(name: string): { first: string; rest: string } {
  const parts = name.trim().split(/\s+/);
  if (parts.length <= 1) return { first: parts[0]?.toUpperCase() ?? "", rest: "" };
  return { first: parts[0].toUpperCase(), rest: parts.slice(1).join(" ").toUpperCase() };
}

function splitVenue(venue?: string): { main: string; sub: string } {
  if (!venue) return { main: "", sub: "" };
  const parts = venue.split(/\s*[-–]\s*/);
  if (parts.length >= 2) {
    return {
      main: parts[0].trim().toUpperCase(),
      sub: parts.slice(1).join(" - ").trim().toUpperCase(),
    };
  }
  const comma = venue.split(",");
  if (comma.length >= 2) {
    return {
      main: comma[0].trim().toUpperCase(),
      sub: comma.slice(1).join(",").trim().toUpperCase(),
    };
  }
  return { main: venue.toUpperCase(), sub: "" };
}

function withAlpha(hex: string, alpha: number): string {
  const h = hex.replace("#", "");
  if (h.length !== 6) return `rgba(74,222,128,${alpha})`;
  const r = parseInt(h.slice(0, 2), 16);
  const g = parseInt(h.slice(2, 4), 16);
  const b = parseInt(h.slice(4, 6), 16);
  return `rgba(${r},${g},${b},${alpha})`;
}

function roundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
): void {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function formatPosterDate(iso: string): { day: string; monthShort: string; weekday: string } {
  try {
    const d = new Date(iso + "T12:00:00");
    const day = String(d.getDate()).padStart(2, "0");
    const monthShort = d
      .toLocaleDateString("pt-BR", { month: "short" })
      .replace(".", "")
      .toUpperCase();
    const weekday = d.toLocaleDateString("pt-BR", { weekday: "long" }).toUpperCase();
    return { day, monthShort, weekday };
  } catch {
    return { day: "--", monthShort: "---", weekday: "---" };
  }
}

/**
 * Classic heraldic shield: flat top with rounded corners, straight sides,
 * bezier curves meeting at a bottom center point.
 */
function shieldPath(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  w: number,
  h: number,
): void {
  const hw = w / 2;
  const top = cy - h / 2;
  const r = Math.min(16, hw * 0.18);

  ctx.beginPath();
  ctx.moveTo(cx - hw + r, top);
  ctx.lineTo(cx + hw - r, top);
  ctx.quadraticCurveTo(cx + hw, top, cx + hw, top + r);
  ctx.lineTo(cx + hw, top + h * 0.6);
  ctx.bezierCurveTo(cx + hw, top + h * 0.87, cx + hw * 0.28, top + h, cx, top + h);
  ctx.bezierCurveTo(cx - hw * 0.28, top + h, cx - hw, top + h * 0.87, cx - hw, top + h * 0.6);
  ctx.lineTo(cx - hw, top + r);
  ctx.quadraticCurveTo(cx - hw, top, cx - hw + r, top);
  ctx.closePath();
}

function drawCanvasBackground(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  brandA: ResolvedTeamBranding,
  brandB: ResolvedTeamBranding,
): void {
  ctx.fillStyle = THEME.canvas;
  ctx.fillRect(0, 0, width, height);

  // Left team color sweep
  const left = ctx.createLinearGradient(0, 0, width * 0.52, 0);
  left.addColorStop(0, withAlpha(brandA.primary, 0.45));
  left.addColorStop(0.5, withAlpha(brandA.primary, 0.1));
  left.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = left;
  ctx.fillRect(0, 0, width * 0.52, height);

  // Right team color sweep
  const right = ctx.createLinearGradient(width, 0, width * 0.48, 0);
  right.addColorStop(0, withAlpha(brandB.primary, 0.45));
  right.addColorStop(0.5, withAlpha(brandB.primary, 0.1));
  right.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = right;
  ctx.fillRect(width * 0.48, 0, width * 0.52, height);

  // Center vignette
  const vignette = ctx.createRadialGradient(
    width / 2,
    height * 0.42,
    50,
    width / 2,
    height * 0.42,
    width * 0.88,
  );
  vignette.addColorStop(0, "rgba(0,0,0,0)");
  vignette.addColorStop(1, "rgba(0,0,0,0.65)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, width, height);
}

function drawOuterBorder(ctx: CanvasRenderingContext2D, width: number, height: number): void {
  roundRect(ctx, 14, 14, width - 28, height - 28, 8);
  ctx.strokeStyle = "rgba(255,255,255,0.1)";
  ctx.lineWidth = 1.5;
  ctx.stroke();
}

function drawTrophyIcon(ctx: CanvasRenderingContext2D, cx: number, cy: number, size: number): void {
  const s = size;
  ctx.save();

  // Shield outline around trophy
  shieldPath(ctx, cx, cy + s * 0.1, s * 1.3, s * 1.4);
  ctx.strokeStyle = THEME.accent;
  ctx.lineWidth = 3;
  ctx.stroke();

  // Trophy body
  ctx.fillStyle = THEME.accent;
  ctx.beginPath();
  ctx.moveTo(cx - s * 0.32, cy - s * 0.28);
  ctx.lineTo(cx + s * 0.32, cy - s * 0.28);
  ctx.lineTo(cx + s * 0.22, cy + s * 0.08);
  ctx.lineTo(cx - s * 0.22, cy + s * 0.08);
  ctx.closePath();
  ctx.fill();

  // Trophy stem
  ctx.fillRect(cx - s * 0.09, cy + s * 0.08, s * 0.18, s * 0.2);

  // Trophy base
  ctx.beginPath();
  ctx.moveTo(cx - s * 0.24, cy + s * 0.28);
  ctx.lineTo(cx + s * 0.24, cy + s * 0.28);
  ctx.lineTo(cx + s * 0.18, cy + s * 0.38);
  ctx.lineTo(cx - s * 0.18, cy + s * 0.38);
  ctx.closePath();
  ctx.fill();

  // Trophy arms (handles)
  ctx.strokeStyle = THEME.accent;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.arc(cx - s * 0.5, cy - s * 0.1, s * 0.2, Math.PI * 0.5, Math.PI * 1.5);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(cx + s * 0.5, cy - s * 0.1, s * 0.2, -Math.PI * 0.5, Math.PI * 0.5);
  ctx.stroke();

  ctx.restore();
}

function drawCompetitionHeader(
  ctx: CanvasRenderingContext2D,
  data: PreMatchPosterData,
  cx: number,
  y: number,
  layout: Layout,
): number {
  drawTrophyIcon(ctx, cx, y + 32, 26);

  const titleY = y + 100;
  const { first, rest } = splitTournamentTitle(data.tournamentName);

  ctx.font = `700 ${layout.compFont}px Oswald, Inter, sans-serif`;
  ctx.textBaseline = "alphabetic";

  if (rest) {
    // "COPA" in green + "CHARQUEADAS" in white on same line, centered together
    const firstW = ctx.measureText(first + " ").width;
    const restW = ctx.measureText(rest).width;
    const totalW = firstW + restW;
    const startX = cx - totalW / 2;

    ctx.textAlign = "left";
    ctx.fillStyle = THEME.accent;
    ctx.fillText(first + " ", startX, titleY);

    ctx.fillStyle = THEME.foreground;
    ctx.fillText(rest, startX + firstW, titleY);
  } else {
    ctx.textAlign = "center";
    ctx.fillStyle = THEME.accent;
    ctx.fillText(first, cx, titleY);
  }

  // Round label: "— RODADA 5 —"
  const roundText = data.roundLabel?.toUpperCase() ?? "PRÓXIMA PARTIDA";
  const subY = titleY + layout.compFont + 20;

  ctx.font = `600 ${layout.compSubFont}px Oswald, Inter, sans-serif`;
  ctx.fillStyle = THEME.accent;
  ctx.textAlign = "center";

  const textW = ctx.measureText(roundText).width;
  const lineLen = 70;
  const lineGap = 14;
  const lineY = subY - layout.compSubFont * 0.35;

  ctx.strokeStyle = withAlpha(THEME.accent, 0.6);
  ctx.lineWidth = 1.5;

  ctx.beginPath();
  ctx.moveTo(cx - textW / 2 - lineGap - lineLen, lineY);
  ctx.lineTo(cx - textW / 2 - lineGap, lineY);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(cx + textW / 2 + lineGap, lineY);
  ctx.lineTo(cx + textW / 2 + lineGap + lineLen, lineY);
  ctx.stroke();

  ctx.fillText(roundText, cx, subY);

  return subY + 42;
}

function drawClassicShield(
  ctx: CanvasRenderingContext2D,
  initials: string,
  cx: number,
  cy: number,
  w: number,
  h: number,
  fontSize: number,
  brand: ResolvedTeamBranding,
): void {
  // Outer glow
  ctx.save();
  ctx.shadowColor = withAlpha(brand.primary, 1);
  ctx.shadowBlur = 40;
  shieldPath(ctx, cx, cy, w, h);
  ctx.strokeStyle = brand.primary;
  ctx.lineWidth = 4.5;
  ctx.stroke();
  ctx.restore();

  // Fill with dark gradient
  shieldPath(ctx, cx, cy, w, h);
  const fill = ctx.createLinearGradient(cx, cy - h / 2, cx, cy + h / 2);
  fill.addColorStop(0, withAlpha(brand.secondary ?? brand.primary, 1));
  fill.addColorStop(0.7, "#060808");
  fill.addColorStop(1, "#020202");
  ctx.fillStyle = fill;
  ctx.fill();

  // Outer border
  shieldPath(ctx, cx, cy, w, h);
  ctx.strokeStyle = brand.primary;
  ctx.lineWidth = 3;
  ctx.stroke();

  // Inner subtle border
  shieldPath(ctx, cx, cy, w - 12, h - 12);
  ctx.strokeStyle = withAlpha(brand.primary, 0.2);
  ctx.lineWidth = 1;
  ctx.stroke();

  // Initials
  ctx.fillStyle = brand.accent;
  ctx.font = `700 ${fontSize}px Oswald, Inter, sans-serif`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.shadowColor = withAlpha(brand.primary, 0.3);
  ctx.shadowBlur = 8;
  ctx.fillText(initials, cx, cy + 4);
  ctx.shadowBlur = 0;
  ctx.textBaseline = "alphabetic";
}

function drawVsText(ctx: CanvasRenderingContext2D, cx: number, cy: number, fontSize: number): void {
  ctx.save();
  ctx.font = `700 ${fontSize}px Oswald, Inter, sans-serif`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = "#ffffff";
  ctx.shadowColor = "rgba(255,255,255,0.2)";
  ctx.shadowBlur = 10;
  ctx.fillText("VS", cx, cy);
  ctx.restore();
  ctx.textBaseline = "alphabetic";
}

function drawHorizontalMatchup(
  ctx: CanvasRenderingContext2D,
  data: PreMatchPosterData,
  width: number,
  startY: number,
  layout: Layout,
  brandA: ResolvedTeamBranding,
  brandB: ResolvedTeamBranding,
): number {
  const cx = width / 2;
  const teamAX = width * 0.265;
  const teamBX = width * 0.735;
  const shieldCY = startY + layout.shieldH / 2 + 8;
  const nameMaxW = Math.max(160, 2 * (cx - 36 - teamAX));

  drawClassicShield(
    ctx,
    shortOf(data.teamA),
    teamAX,
    shieldCY,
    layout.shieldW,
    layout.shieldH,
    layout.shieldFont,
    brandA,
  );
  drawClassicShield(
    ctx,
    shortOf(data.teamB),
    teamBX,
    shieldCY,
    layout.shieldW,
    layout.shieldH,
    layout.shieldFont,
    brandB,
  );

  drawVsText(ctx, cx, shieldCY + 4, layout.vsFont);

  const nameY = shieldCY + layout.shieldH / 2 + 56;
  const nameBottomA = drawFittedTeamName(ctx, data.teamA, teamAX, nameY, nameMaxW, layout.teamFont);
  const nameBottomB = drawFittedTeamName(ctx, data.teamB, teamBX, nameY, nameMaxW, layout.teamFont);

  return Math.max(nameBottomA, nameBottomB) + 28;
}

function drawCalendarIcon(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  s: number,
  color: string,
): void {
  ctx.strokeStyle = color;
  ctx.lineWidth = 2.5;
  // Body
  roundRect(ctx, cx - s / 2, cy - s * 0.35, s, s * 0.85, 4);
  ctx.stroke();
  // Rings at top
  ctx.beginPath();
  ctx.moveTo(cx - s * 0.25, cy - s * 0.35);
  ctx.lineTo(cx - s * 0.25, cy - s * 0.55);
  ctx.moveTo(cx + s * 0.25, cy - s * 0.35);
  ctx.lineTo(cx + s * 0.25, cy - s * 0.55);
  ctx.stroke();
  // Grid dots
  ctx.fillStyle = color;
  const dotR = s * 0.07;
  const dotY = cy + s * 0.05;
  for (let col = -1; col <= 1; col++) {
    ctx.beginPath();
    ctx.arc(cx + col * s * 0.27, dotY, dotR, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawClockIcon(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  s: number,
  color: string,
): void {
  const r = s * 0.45;
  ctx.strokeStyle = color;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(cx, cy);
  ctx.lineTo(cx, cy - r * 0.6);
  ctx.moveTo(cx, cy);
  ctx.lineTo(cx + r * 0.45, cy + r * 0.3);
  ctx.stroke();
}

function drawStadiumIcon(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  s: number,
  color: string,
): void {
  ctx.strokeStyle = color;
  ctx.lineWidth = 2.5;
  // Outer structure
  roundRect(ctx, cx - s * 0.45, cy - s * 0.28, s * 0.9, s * 0.56, 4);
  ctx.stroke();
  // Inner arch
  ctx.beginPath();
  ctx.arc(cx, cy + s * 0.04, s * 0.28, Math.PI, 0);
  ctx.stroke();
  // Base line
  ctx.beginPath();
  ctx.moveTo(cx - s * 0.45, cy + s * 0.28);
  ctx.lineTo(cx + s * 0.45, cy + s * 0.28);
  ctx.stroke();
}

function drawInfoRow(
  ctx: CanvasRenderingContext2D,
  icon: "date" | "time" | "venue",
  value: string,
  label: string,
  blockX: number,
  rowCY: number,
  layout: Layout,
): void {
  const s = layout.infoIconSize;
  const iconCX = blockX + s + 32;
  const textX = iconCX + s * 0.65 + 24;

  if (icon === "date") drawCalendarIcon(ctx, iconCX, rowCY, s, THEME.accent);
  if (icon === "time") drawClockIcon(ctx, iconCX, rowCY, s, THEME.accent);
  if (icon === "venue") drawStadiumIcon(ctx, iconCX, rowCY, s, THEME.accent);

  ctx.textAlign = "left";
  ctx.textBaseline = "alphabetic";

  ctx.fillStyle = THEME.foreground;
  ctx.font = `700 ${layout.infoValue}px Oswald, Inter, sans-serif`;
  ctx.fillText(value, textX, rowCY + layout.infoValue * 0.18);

  ctx.fillStyle = THEME.accent;
  ctx.font = `600 ${layout.infoLabel}px Inter, sans-serif`;
  ctx.fillText(label, textX, rowCY + layout.infoValue * 0.18 + layout.infoLabel + 8);
}

function drawInfoBlock(
  ctx: CanvasRenderingContext2D,
  data: PreMatchPosterData,
  width: number,
  y: number,
  layout: Layout,
): void {
  const { day, monthShort, weekday } = formatPosterDate(data.date);
  const venue = splitVenue(data.venue);
  const rowCount = 1 + (data.time ? 1 : 0) + (data.venue ? 1 : 0);
  const rowH = layout.infoRowH;
  const blockW = width - layout.padding * 2 - 24;
  const blockH = rowCount * rowH + 48;
  const x = (width - blockW) / 2;

  roundRect(ctx, x, y, blockW, blockH, 20);
  ctx.fillStyle = THEME.card;
  ctx.fill();
  ctx.strokeStyle = THEME.cardBorder;
  ctx.lineWidth = 1;
  ctx.stroke();

  let rowCY = y + rowH / 2 + 24;

  drawInfoRow(ctx, "date", `${day} ${monthShort}`, weekday, x, rowCY, layout);
  if (data.time) {
    rowCY += rowH;
    drawInfoRow(ctx, "time", data.time, "HORÁRIO", x, rowCY, layout);
  }
  if (data.venue) {
    rowCY += rowH;
    drawInfoRow(ctx, "venue", venue.main, venue.sub || "LOCAL", x, rowCY, layout);
  }
}

function drawFooter(ctx: CanvasRenderingContext2D, cx: number, y: number, fontSize: number): void {
  ctx.textAlign = "center";
  ctx.textBaseline = "alphabetic";
  ctx.fillStyle = withAlpha(THEME.foreground, 0.5);
  ctx.font = `500 ${fontSize}px Inter, sans-serif`;
  ctx.fillText("footballer.app", cx, y);
}

function drawPoster(
  ctx: CanvasRenderingContext2D,
  data: PreMatchPosterData,
  brandA: ResolvedTeamBranding,
  brandB: ResolvedTeamBranding,
  format: PreMatchPosterFormat,
): void {
  const layout = layoutFor(format);
  const { width, height } = layout;
  const cx = width / 2;
  const isStory = format === "story";

  drawCanvasBackground(ctx, width, height, brandA, brandB);
  drawOuterBorder(ctx, width, height);

  const headerEnd = drawCompetitionHeader(ctx, data, cx, isStory ? 72 : 52, layout);

  const matchupEnd = drawHorizontalMatchup(
    ctx,
    data,
    width,
    headerEnd + (isStory ? 72 : 36),
    layout,
    brandA,
    brandB,
  );

  const rowCount = 1 + (data.time ? 1 : 0) + (data.venue ? 1 : 0);
  const infoBlockH = rowCount * layout.infoRowH + 48;
  const footerY = height - (isStory ? 60 : 40);
  const infoY = isStory
    ? footerY - infoBlockH - 48
    : Math.max(matchupEnd + 40, footerY - infoBlockH - 40);

  drawInfoBlock(ctx, data, width, infoY, layout);
  drawFooter(ctx, cx, footerY, layout.footerFont);
}

async function waitForFonts(): Promise<void> {
  if (typeof document !== "undefined" && document.fonts?.ready) {
    await document.fonts.ready;
  }
}

function renderPoster(
  data: PreMatchPosterData,
  brandA: ResolvedTeamBranding,
  brandB: ResolvedTeamBranding,
  format: PreMatchPosterFormat,
): HTMLCanvasElement {
  const canvas = document.createElement("canvas");
  const isStory = format === "story";
  canvas.width = isStory ? STORY_W : FEED_W;
  canvas.height = isStory ? STORY_H : FEED_H;

  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Não foi possível gerar o poster.");

  drawPoster(ctx, data, brandA, brandB, format);
  return canvas;
}

export function buildPreMatchPosterCaption(data: PreMatchPosterData): string {
  const { day, monthShort, weekday } = formatPosterDate(data.date);
  const dateLine = `${day} ${monthShort} · ${weekday}`;
  const timeLine = data.time ? `Horário: ${data.time}` : "";
  const venueLine = data.venue ? `Local: ${data.venue}` : "";
  const roundLine = data.roundLabel ?? "";

  return [
    `${data.teamA} vs ${data.teamB}`,
    data.tournamentName,
    roundLine,
    dateLine,
    timeLine,
    venueLine,
    "",
    "footballer.app",
  ]
    .filter(Boolean)
    .join("\n");
}

export async function createPreMatchPosterImage(
  data: PreMatchPosterData,
  format: PreMatchPosterFormat = "story",
): Promise<Blob> {
  await waitForFonts();
  const canvas = renderPoster(
    data,
    getTeamBranding(data.teamABranding),
    getTeamBranding(data.teamBBranding),
    format,
  );

  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (blob) resolve(blob);
        else reject(new Error("Falha ao exportar poster."));
      },
      "image/png",
      1,
    );
  });
}

export function getPreMatchPosterAspect(format: PreMatchPosterFormat): string {
  return format === "story" ? "9 / 16" : "4 / 5";
}

export function getPreMatchPosterLabel(format: PreMatchPosterFormat): string {
  return format === "story" ? "Story · 9:16" : "Feed · 4:5";
}
