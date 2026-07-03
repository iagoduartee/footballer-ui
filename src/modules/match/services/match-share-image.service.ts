import type { MatchSharePayload } from "@/modules/match/types/match-share.types";
import type { SocialCardFormat } from "@/modules/media-studio/types/social-card.types";
import {
  createSocialCardCanvas,
  drawBrandHeader,
  drawHeroBlock,
  drawMinimalBackground,
  drawMinimalFooter,
  drawPillBadges,
  drawPlayerIdentity,
  drawStatStrip,
  NIKE_THEME,
} from "@/modules/media-studio/services/social-card-canvas.utils";

const ACCENT = NIKE_THEME.accent;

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

export async function createMatchShareImage(
  payload: MatchSharePayload,
  format: SocialCardFormat = "story",
): Promise<Blob> {
  const { canvas, ctx, layout, zones } = createSocialCardCanvas(format);
  const cx = layout.width / 2;

  drawMinimalBackground(ctx, layout, ACCENT);
  drawBrandHeader(ctx, layout, zones, "Última partida", ACCENT);
  drawPlayerIdentity(
    ctx,
    layout,
    zones,
    cx,
    payload.playerName,
    `${payload.teamAName} vs ${payload.teamBName}`,
  );

  const score = `${payload.scoreA} — ${payload.scoreB}`;
  drawHeroBlock(
    ctx,
    layout,
    zones,
    cx,
    score,
    `Nota ${payload.rating.toFixed(1)} · ${payload.goals} gols · ${payload.assists} assist.`,
    ACCENT,
    layout.scoreSize,
  );

  drawStatStrip(
    ctx,
    layout,
    zones,
    [
      { label: "Nota", value: payload.rating.toFixed(1) },
      { label: "Gols", value: String(payload.goals) },
      { label: "Assist.", value: String(payload.assists) },
      {
        label: "Placar",
        value: `${payload.scoreA}:${payload.scoreB}`,
      },
    ],
    ACCENT,
  );

  const pills = payload.highlights.slice(0, 3).map((item) => item.label);
  if (pills.length === 0 && payload.rating >= 7.5) {
    pills.push("Grande atuação");
  }
  drawPillBadges(ctx, layout, zones, cx, pills, ACCENT);
  drawMinimalFooter(ctx, layout, zones, ACCENT);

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

function isSecureContext(): boolean {
  return typeof window !== "undefined" && window.isSecureContext;
}

export function canAttemptNativeImageShare(): boolean {
  return (
    isSecureContext() &&
    typeof navigator !== "undefined" &&
    typeof navigator.share === "function" &&
    isMobileUserAgent()
  );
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
