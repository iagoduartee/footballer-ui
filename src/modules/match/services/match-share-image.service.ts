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
    throw new Error("Nao foi possivel gerar a imagem.");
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
  ctx.fillText("RELATORIO DA PARTIDA", WIDTH / 2, 268);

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

export async function shareMatchShareImage(blob: Blob, caption: string): Promise<boolean> {
  const file = new File([blob], "footballer-match.png", { type: "image/png" });
  const shareData: ShareData = {
    title: "Minha partida — Footballer+",
    text: caption,
    files: [file],
  };

  if (navigator.share && navigator.canShare?.(shareData)) {
    await navigator.share(shareData);
    return true;
  }

  return false;
}

export async function copyMatchShareCaption(caption: string): Promise<void> {
  await navigator.clipboard.writeText(caption);
}
