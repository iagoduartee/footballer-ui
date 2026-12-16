import { useCallback, useEffect, useState } from "react";
import { Copy, Download, Instagram, Loader2, Share2, Sparkles } from "lucide-react";
import {
  ShareCardPreviewFrame,
  shareCardDialogClassName,
} from "@/shared/components/share-card-preview-frame";
import { Button } from "@/shared/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/shared/components/ui/dialog";
import type { MatchSharePayload } from "@/modules/match/types/match-share.types";
import {
  buildMatchShareCaption,
  canAttemptNativeImageShare,
  copyMatchShareCaption,
  createMatchShareImage,
  downloadMatchShareImage,
  shareMatchImageBestEffort,
} from "@/modules/match/services/match-share-image.service";

type MatchShareDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  payload: MatchSharePayload;
};

export function MatchShareDialog({ open, onOpenChange, payload }: MatchShareDialogProps) {
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [imageBlob, setImageBlob] = useState<Blob | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isSharing, setIsSharing] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const caption = buildMatchShareCaption(payload);
  const fileName = `footballer-${payload.playerName.toLowerCase().replace(/\s+/g, "-")}.png`;

  const generateImage = useCallback(async () => {
    setIsGenerating(true);
    setErrorMessage(null);
    setStatusMessage(null);

    try {
      const blob = await createMatchShareImage(payload);
      const url = URL.createObjectURL(blob);
      setImageBlob(blob);
      setPreviewUrl((previous) => {
        if (previous) {
          URL.revokeObjectURL(previous);
        }
        return url;
      });
    } catch {
      setErrorMessage("Não foi possível gerar o card. Tente novamente.");
    } finally {
      setIsGenerating(false);
    }
  }, [payload]);

  useEffect(() => {
    if (!open) {
      return;
    }
    void generateImage();
  }, [open, generateImage]);

  useEffect(() => {
    return () => {
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);

  const handleDownload = () => {
    if (!imageBlob) {
      return;
    }
    downloadMatchShareImage(imageBlob, fileName);
    setStatusMessage("Card salvo na galeria.");
  };

  const handleShare = async () => {
    if (!imageBlob) {
      return;
    }

    if (!canAttemptNativeImageShare()) {
      downloadMatchShareImage(imageBlob, fileName);
      openInstagramApp();
      setStatusMessage("Card salvo! Escolha ele na galeria dentro dos Stories.");
      return;
    }

    setIsSharing(true);
    setErrorMessage(null);
    try {
      const result = await shareMatchImageBestEffort(imageBlob, fileName);
      if (result.type === "cancelled") {
        return;
      }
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
              <Sparkles className="h-5 w-5 text-primary" aria-hidden />
              Compartilhar nos Stories
            </DialogTitle>
            <DialogDescription>
              Pela web, a imagem não entra sozinha no Instagram. Salve o card e publique manualmente
              nos Stories.
            </DialogDescription>
          </DialogHeader>

          <div className="bg-muted/20 px-5 py-3">
            <ShareCardPreviewFrame
              aspectRatio="9 / 16"
              chromeReserve="17rem"
              className="rounded-2xl border border-primary/25 bg-background shadow-lg shadow-primary/10"
            >
              {isGenerating ? (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-xs text-muted-foreground">
                  <Loader2 className="h-6 w-6 animate-spin text-primary" aria-hidden />
                  Gerando card...
                </div>
              ) : null}
              {!isGenerating && previewUrl ? (
                <img
                  src={previewUrl}
                  alt="Visualização do card para compartilhar"
                  className="absolute inset-0 h-full w-full object-cover"
                />
              ) : null}
              {!isGenerating && !previewUrl ? (
                <div className="absolute inset-0 flex items-center justify-center px-4 text-center text-xs text-muted-foreground">
                  Visualização indisponível
                </div>
              ) : null}
            </ShareCardPreviewFrame>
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
            {canAttemptNativeImageShare() ? "Compartilhar card" : "Compartilhar no Instagram"}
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
              disabled={isGenerating}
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
