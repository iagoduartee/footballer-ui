import { useCallback, useEffect, useMemo, useState } from "react";
import { Copy, Download, ImageIcon, Instagram, Loader2, Share2 } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/shared/components/ui/dialog";
import {
  ShareCardPreviewFrame,
  shareCardDialogClassName,
} from "@/shared/components/share-card-preview-frame";
import { Button } from "@/shared/components/ui/button";
import { getTeamBranding } from "@/modules/team/lib/team-branding";
import {
  buildPreMatchPosterCaption,
  createPreMatchPosterImage,
  getPreMatchPosterAspect,
  getPreMatchPosterLabel,
  type PreMatchPosterData,
  type PreMatchPosterFormat,
} from "@/modules/team/services/pre-match-poster.service";
import {
  canAttemptNativeImageShare,
  copyMatchShareCaption,
  downloadMatchShareImage,
  openInstagramApp,
  shareMatchImageBestEffort,
} from "@/modules/match/services/match-share-image.service";

export type { PreMatchPosterData };

type MatchPosterModalProps = {
  readonly open: boolean;
  readonly onOpenChange: (open: boolean) => void;
  readonly data: PreMatchPosterData | null;
};

export function MatchPosterModal({ open, onOpenChange, data }: MatchPosterModalProps) {
  const [format, setFormat] = useState<PreMatchPosterFormat>("story");
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [imageBlob, setImageBlob] = useState<Blob | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isSharing, setIsSharing] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const caption = data ? buildPreMatchPosterCaption(data) : "";
  const fileName = data
    ? `footballer-poster-${data.teamA.toLowerCase().replace(/\s+/g, "-")}-vs-${data.teamB.toLowerCase().replace(/\s+/g, "-")}.png`
    : "footballer-poster.png";

  const generateImage = useCallback(async () => {
    if (!data) return;

    setIsGenerating(true);
    setErrorMessage(null);
    setStatusMessage(null);

    try {
      const brandA = getTeamBranding(null);
      const brandB = getTeamBranding(null);
      const blob = await createPreMatchPosterImage(data, brandA, brandB, format);
      const url = URL.createObjectURL(blob);
      setImageBlob(blob);
      setPreviewUrl((previous) => {
        if (previous) URL.revokeObjectURL(previous);
        return url;
      });
    } catch {
      setErrorMessage("Não foi possível gerar o poster. Tente novamente.");
    } finally {
      setIsGenerating(false);
    }
  }, [data, format]);

  useEffect(() => {
    if (!open || !data) return;
    void generateImage();
  }, [open, data, generateImage]);

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  useEffect(() => {
    if (!open) {
      setFormat("story");
      setStatusMessage(null);
      setErrorMessage(null);
    }
  }, [open]);

  const handleDownload = () => {
    if (!imageBlob) return;
    downloadMatchShareImage(imageBlob, fileName);
    setStatusMessage("Poster salvo na galeria.");
  };

  const handleShare = async () => {
    if (!imageBlob) return;

    if (!canAttemptNativeImageShare()) {
      downloadMatchShareImage(imageBlob, fileName);
      openInstagramApp();
      setStatusMessage("Poster salvo! Escolha-o na galeria dentro dos Stories.");
      return;
    }

    setIsSharing(true);
    setErrorMessage(null);
    try {
      const result = await shareMatchImageBestEffort(imageBlob, fileName);
      if (result.type === "cancelled") return;
      setStatusMessage(result.message);
    } catch {
      setErrorMessage("Não foi possível compartilhar. Tente baixar o PNG.");
    } finally {
      setIsSharing(false);
    }
  };

  const handleCopyCaption = async () => {
    try {
      await copyMatchShareCaption(caption);
      setStatusMessage("Legenda copiada para a área de transferência.");
    } catch {
      setErrorMessage("Não foi possível copiar a legenda.");
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className={shareCardDialogClassName}>
        <div className="min-h-0 overflow-y-auto">
          <DialogHeader className="space-y-1 border-b border-border/60 px-5 py-3 pr-10 text-left">
            <DialogTitle className="flex items-center gap-2 font-display text-lg">
              <ImageIcon className="h-5 w-5 text-primary" aria-hidden />
              Poster pré-partida
            </DialogTitle>
            <DialogDescription>
              Gere um post com as cores dos times para Instagram Feed ou Stories.
            </DialogDescription>
          </DialogHeader>

          <div className="flex gap-2 border-b border-border/60 px-5 py-2">
            {(["story", "feed"] as const).map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setFormat(item)}
                className={`flex-1 rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors ${
                  format === item
                    ? "border-primary bg-primary/15 text-primary"
                    : "border-border text-muted-foreground hover:border-primary/40"
                }`}
              >
                {getPreMatchPosterLabel(item)}
              </button>
            ))}
          </div>

          <div className="bg-muted/20 px-5 py-3">
            <ShareCardPreviewFrame
              aspectRatio={getPreMatchPosterAspect(format)}
              chromeReserve="19.5rem"
              className="rounded-2xl border border-primary/25 bg-background shadow-lg shadow-primary/10"
            >
              {isGenerating ? (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-xs text-muted-foreground">
                  <Loader2 className="h-6 w-6 animate-spin text-primary" aria-hidden />
                  Gerando poster...
                </div>
              ) : null}
              {!isGenerating && previewUrl ? (
                <img
                  src={previewUrl}
                  alt="Visualização do poster pré-partida"
                  className="absolute inset-0 h-full w-full object-cover"
                />
              ) : null}
              {!isGenerating && !previewUrl ? (
                <div className="absolute inset-0 flex items-center justify-center px-4 text-center text-xs text-muted-foreground">
                  Visualização indisponível
                </div>
              ) : null}
            </ShareCardPreviewFrame>
            <p className="mt-2 text-center text-[11px] text-muted-foreground">
              {format === "story"
                ? "Exportado em 1080 × 1920 — ideal para Stories."
                : "Exportado em 1080 × 1350 — ideal para Feed."}
            </p>
          </div>
        </div>

        <div className="shrink-0 space-y-2 border-t border-border/60 px-5 py-3">
          <Button
            type="button"
            className="h-11 w-full gap-2 bg-gradient-to-r from-primary via-primary to-emerald-400 font-semibold text-primary-foreground shadow-md shadow-primary/25 hover:opacity-95"
            onClick={() => void handleShare()}
            disabled={!imageBlob || isGenerating || isSharing}
          >
            {isSharing ? (
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
            ) : canAttemptNativeImageShare() ? (
              <Share2 className="h-4 w-4" aria-hidden />
            ) : (
              <Instagram className="h-4 w-4" aria-hidden />
            )}
            {canAttemptNativeImageShare() ? "Compartilhar poster" : "Compartilhar no Instagram"}
          </Button>

          <div className="grid grid-cols-2 gap-2">
            <Button
              type="button"
              variant="outline"
              className="gap-2"
              onClick={handleDownload}
              disabled={!imageBlob || isGenerating}
            >
              <Download className="h-4 w-4" aria-hidden />
              Baixar PNG
            </Button>
            <Button
              type="button"
              variant="outline"
              className="gap-2"
              onClick={() => void handleCopyCaption()}
              disabled={isGenerating || !data}
            >
              <Copy className="h-4 w-4" aria-hidden />
              Copiar legenda
            </Button>
          </div>

          {statusMessage ? (
            <p className="text-center text-xs text-primary">{statusMessage}</p>
          ) : null}
          {errorMessage ? (
            <p className="text-center text-xs text-destructive">{errorMessage}</p>
          ) : null}
        </div>
      </DialogContent>
    </Dialog>
  );
}
