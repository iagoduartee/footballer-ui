import type { MatchSharePayload } from "@/modules/match/types/match-share.types";

const WIDTH = 1080;
const HEIGHT = 1920;

const COLORS = {
  background: "#141f1a",
  card: "#1c2a24",
  primary: "#5ecf7a",
  foreground: "#f2f7f4",
  muted: "#8fa899",
  stripe: "#243830",
} as const;

function drawPitchStripes(ctx: CanvasRenderingContext2D): void {
  const stripeWidth = 86;
  ctx.fillStyle = COLORS.background;
  ctx.fillRect(0, 0, WIDTH, HEIGHT);

  for (let x = 0; x < WIDTH; x += stripeWidth * 2) {
    ctx.fillStyle = COLORS.stripe;
    ctx.fillRect(x, 0, stripeWidth, HEIGHT);
  }

  const gradient = ctx.createLinearGradient(0, 0, 0, HEIGHT);
  gradient.addColorStop(0, "rgba(20, 31, 26, 0.2)");
  gradient.addColorStop(0.5, "rgba(20, 31, 26, 0.75)");
  gradient.addColorStop(1, "rgba(20, 31, 26, 0.95)");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, WIDTH, HEIGHT);
}

function drawRoundedRect(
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

function ratingColor(rating: number): string {
  if (rating >= 7.5) return "#5ecf7a";
  if (rating >= 6.0) return "#e5b84a";
  return "#e06b5a";
}

export function buildMatchShareCaption(payload: MatchSharePayload): string {
  const scoreLine = `${payload.teamAName} ${payload.scoreA} x ${payload.scoreB} ${payload.teamBName}`;
  const statLine = `Nota ${payload.rating.toFixed(1)} · G/A ${payload.goals}/${payload.assists}`;
  const highlightLines = payload.highlights
    .slice(0, 5)
    .map((item) => item.label)
    .join("\n");

  return [
    `${payload.playerName} — ${payload.tournamentName}`,
    scoreLine,
    statLine,
    highlightLines,
    "",
    "Footballer+",
  ]
    .filter(Boolean)
    .join("\n");
}

export async function createMatchShareImage(payload: MatchSharePayload): Promise<Blob> {
  const canvas = document.createElement("canvas");
  canvas.width = WIDTH;
  canvas.height = HEIGHT;

  const ctx = canvas.getContext("2d");
  if (!ctx) {
    throw new Error("Não foi possível gerar a imagem.");
  }

  drawPitchStripes(ctx);

  drawRoundedRect(ctx, 72, 120, WIDTH - 144, HEIGHT - 240, 48);
  ctx.fillStyle = COLORS.card;
  ctx.fill();
  ctx.strokeStyle = "rgba(94, 207, 122, 0.35)";
  ctx.lineWidth = 3;
  ctx.stroke();

  ctx.textAlign = "center";
  ctx.fillStyle = COLORS.primary;
  ctx.font = "bold 36px Oswald, Inter, sans-serif";
  ctx.fillText("FOOTBALLER+", WIDTH / 2, 220);

  ctx.fillStyle = COLORS.muted;
  ctx.font = "600 28px Inter, sans-serif";
  ctx.fillText("RELATÓRIO DA PARTIDA", WIDTH / 2, 268);

  ctx.fillStyle = COLORS.foreground;
  ctx.font = "bold 72px Oswald, Inter, sans-serif";
  ctx.fillText(payload.playerName, WIDTH / 2, 380);

  ctx.font = "500 34px Inter, sans-serif";
  ctx.fillStyle = COLORS.muted;
  ctx.fillText(payload.tournamentName, WIDTH / 2, 430);
  ctx.fillText(payload.date, WIDTH / 2, 472);

  ctx.fillStyle = COLORS.foreground;
  ctx.font = "bold 96px Oswald, Inter, sans-serif";
  const score = `${payload.scoreA}  —  ${payload.scoreB}`;
  ctx.fillText(score, WIDTH / 2, 590);

  ctx.font = "500 32px Inter, sans-serif";
  ctx.fillStyle = COLORS.muted;
  ctx.fillText(`${payload.teamAName} vs ${payload.teamBName}`, WIDTH / 2, 640);

  const ratingY = 780;
  ctx.beginPath();
  ctx.arc(WIDTH / 2, ratingY, 110, 0, Math.PI * 2);
  ctx.fillStyle = "rgba(94, 207, 122, 0.12)";
  ctx.fill();
  ctx.strokeStyle = ratingColor(payload.rating);
  ctx.lineWidth = 6;
  ctx.stroke();

  ctx.fillStyle = ratingColor(payload.rating);
  ctx.font = "bold 88px Oswald, Inter, sans-serif";
  ctx.fillText(payload.rating.toFixed(1), WIDTH / 2, ratingY + 32);

  ctx.fillStyle = COLORS.muted;
  ctx.font = "600 26px Inter, sans-serif";
  ctx.fillText("NOTA DA PARTIDA", WIDTH / 2, ratingY + 160);

  ctx.fillStyle = COLORS.foreground;
  ctx.font = "600 38px Inter, sans-serif";
  ctx.fillText(`${payload.goals} GOL(S)  ·  ${payload.assists} ASSIST(S)`, WIDTH / 2, 1020);

  let highlightY = 1120;
  ctx.textAlign = "left";
  ctx.font = "600 24px Inter, sans-serif";
  ctx.fillStyle = COLORS.primary;
  ctx.fillText("SEUS DESTAQUES", 120, highlightY);
  highlightY += 56;

  payload.highlights.slice(0, 6).forEach((highlight) => {
    drawRoundedRect(ctx, 120, highlightY - 36, WIDTH - 240, 72, 36);
    ctx.fillStyle = "rgba(94, 207, 122, 0.1)";
    ctx.fill();
    ctx.strokeStyle = "rgba(94, 207, 122, 0.25)";
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = COLORS.foreground;
    ctx.font = "600 30px Inter, sans-serif";
    ctx.fillText(highlight.label.toUpperCase(), 160, highlightY + 8);
    highlightY += 96;
  });

  ctx.textAlign = "center";
  ctx.fillStyle = COLORS.muted;
  ctx.font = "500 28px Inter, sans-serif";
  ctx.fillText("Pronto para compartilhar no Instagram", WIDTH / 2, HEIGHT - 180);
  ctx.fillStyle = COLORS.primary;
  ctx.font = "bold 32px Oswald, Inter, sans-serif";
  ctx.fillText("footballer.app", WIDTH / 2, HEIGHT - 130);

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

export function downloadMatchShareImage(blob: Blob, fileName: string): void {
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = fileName;
  anchor.click();
  URL.revokeObjectURL(url);
}

const INSTAGRAM_WEB_URL = "https://www.instagram.com/";
const INSTAGRAM_IOS_APP_URL = "instagram://app";
const INSTAGRAM_ANDROID_INTENT_URL =
  "intent://instagram.com/#Intent;package=com.instagram.android;scheme=https;end";

export const MANUAL_INSTAGRAM_STORY_STEPS = [
  "Salve o card na galeria (botao abaixo).",
  "Abra o Instagram e toque em Stories (+).",
  "Escolha o card na galeria e publique.",
] as const;

function isAndroidUserAgent(): boolean {
  if (typeof navigator === "undefined") {
    return false;
  }
  return /android/i.test(navigator.userAgent);
}

/** Opens Instagram only. Does not attach the generated image. */
export function openInstagramApp(): void {
  if (typeof window === "undefined") {
    return;
  }
  if (isIosUserAgent()) {
    window.location.assign(INSTAGRAM_IOS_APP_URL);
    return;
  }
  if (isAndroidUserAgent()) {
    window.location.assign(INSTAGRAM_ANDROID_INTENT_URL);
    return;
  }
  window.open(INSTAGRAM_WEB_URL, "_blank", "noopener,noreferrer");
}

export type MatchShareFlowResult =
  | { readonly type: "shared"; readonly message: string }
  | {
      readonly type: "manual";
      readonly message: string;
      readonly steps: readonly string[];
    }
  | { readonly type: "cancelled" };

/**
 * Best effort for web: native share sheet first, then save + manual Story steps.
 * A browser cannot inject the image directly into Instagram Stories.
 */
export async function shareMatchImageBestEffort(
  blob: Blob,
  fileName = "footballer-story.png",
): Promise<MatchShareFlowResult> {
  if (canAttemptNativeImageShare()) {
    const shareResult = await shareMatchShareImage(blob);
    if (shareResult.ok && shareResult.method === "web-share") {
      return {
        type: "shared",
        message: "Escolha Instagram na folha de compartilhar.",
      };
    }
    if (shareResult.ok && shareResult.method === "clipboard") {
      return {
        type: "shared",
        message: "Imagem copiada! No Stories, toque e segure para colar.",
      };
    }
    if (shareResult.reason === "cancelled") {
      return { type: "cancelled" };
    }
  }

  downloadMatchShareImage(blob, fileName);
  return {
    type: "manual",
    message: "Card salvo! O Instagram não recebe a imagem automaticamente pela web.",
    steps: MANUAL_INSTAGRAM_STORY_STEPS,
  };
}

export type MatchImageShareResult =
  | { readonly ok: true; readonly method: "web-share" | "clipboard" }
  | { readonly ok: false; readonly reason: "unsupported" | "cancelled" | "failed" };

type ShareImageFormat = {
  readonly blob: Blob;
  readonly fileName: string;
  readonly mimeType: "image/jpeg" | "image/png";
};

function isMobileUserAgent(): boolean {
  if (typeof navigator === "undefined") {
    return false;
  }
  return /android|iphone|ipad|ipod/i.test(navigator.userAgent);
}

function isIosUserAgent(): boolean {
  if (typeof navigator === "undefined") {
    return false;
  }
  return /iphone|ipad|ipod/i.test(navigator.userAgent);
}

export function canAttemptNativeImageShare(): boolean {
  return typeof navigator !== "undefined" && typeof navigator.share === "function" && isMobileUserAgent();
}

async function convertImageBlobToJpeg(blob: Blob, quality = 0.92): Promise<Blob> {
  const imageUrl = URL.createObjectURL(blob);
  try {
    const image = await loadImage(imageUrl);
    const canvas = document.createElement("canvas");
    canvas.width = image.naturalWidth;
    canvas.height = image.naturalHeight;
    const context = canvas.getContext("2d");
    if (!context) {
      throw new Error("Canvas indisponível.");
    }
    context.drawImage(image, 0, 0);
    const jpegBlob = await canvasToBlob(canvas, "image/jpeg", quality);
    if (!jpegBlob) {
      throw new Error("Falha ao converter imagem.");
    }
    return jpegBlob;
  } finally {
    URL.revokeObjectURL(imageUrl);
  }
}

function loadImage(url: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error("Falha ao carregar imagem."));
    image.src = url;
  });
}

function canvasToBlob(
  canvas: HTMLCanvasElement,
  type: string,
  quality?: number,
): Promise<Blob | null> {
  return new Promise((resolve) => {
    canvas.toBlob(resolve, type, quality);
  });
}

async function buildShareImageFormats(blob: Blob): Promise<ShareImageFormat[]> {
  const formats: ShareImageFormat[] = [
    {
      blob,
      fileName: "footballer-story.png",
      mimeType: "image/png",
    },
  ];
  try {
    const jpegBlob = await convertImageBlobToJpeg(blob);
    formats.unshift({
      blob: jpegBlob,
      fileName: "footballer-story.jpg",
      mimeType: "image/jpeg",
    });
  } catch {
    /* keep png only */
  }
  return formats;
}

function canShareFiles(shareData: ShareData): boolean {
  if (!navigator.canShare) {
    return true;
  }
  return navigator.canShare(shareData);
}

async function tryWebShare(shareData: ShareData): Promise<MatchImageShareResult> {
  if (!navigator.share) {
    return { ok: false, reason: "unsupported" };
  }
  if (!canShareFiles(shareData)) {
    return { ok: false, reason: "unsupported" };
  }
  try {
    await navigator.share(shareData);
    return { ok: true, method: "web-share" };
  } catch (error) {
    if (error instanceof DOMException && error.name === "AbortError") {
      return { ok: false, reason: "cancelled" };
    }
    return { ok: false, reason: "failed" };
  }
}

async function tryWebShareImageFile(format: ShareImageFormat): Promise<MatchImageShareResult> {
  const file = new File([format.blob], format.fileName, { type: format.mimeType });
  return tryWebShare({ files: [file] });
}

async function tryWebShareImageWithTitle(format: ShareImageFormat): Promise<MatchImageShareResult> {
  const file = new File([format.blob], format.fileName, { type: format.mimeType });
  return tryWebShare({
    files: [file],
    title: "Footballer+ — Minha partida",
  });
}

async function tryCopyImageToClipboard(blob: Blob): Promise<MatchImageShareResult> {
  if (!navigator.clipboard?.write || typeof ClipboardItem === "undefined") {
    return { ok: false, reason: "unsupported" };
  }
  try {
    await navigator.clipboard.write([new ClipboardItem({ "image/png": blob })]);
    return { ok: true, method: "clipboard" };
  } catch {
    return { ok: false, reason: "failed" };
  }
}

/**
 * Best-effort mobile share for Instagram Stories via the native share sheet.
 * Tries file-only shares first (works better on Android), then clipboard on iOS.
 */
export async function shareMatchShareImage(
  blob: Blob,
  _caption?: string,
): Promise<MatchImageShareResult> {
  const formats = await buildShareImageFormats(blob);

  for (const format of formats) {
    const filesOnlyResult = await tryWebShareImageFile(format);
    if (filesOnlyResult.ok || filesOnlyResult.reason === "cancelled") {
      return filesOnlyResult;
    }
  }

  for (const format of formats) {
    const withTitleResult = await tryWebShareImageWithTitle(format);
    if (withTitleResult.ok || withTitleResult.reason === "cancelled") {
      return withTitleResult;
    }
  }

  if (isIosUserAgent()) {
    const clipboardResult = await tryCopyImageToClipboard(blob);
    if (clipboardResult.ok) {
      return clipboardResult;
    }
  }

  return { ok: false, reason: "unsupported" };
}

export async function copyMatchShareCaption(caption: string): Promise<void> {
  await navigator.clipboard.writeText(caption);
}
