import { useCallback, useEffect, useState } from "react";
import { Copy, Download, Instagram, Loader2, Share2, Sparkles } from "lucide-react";
import { MatchShareSteps } from "@/modules/match/components/match-share-steps";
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
  MANUAL_INSTAGRAM_STORY_STEPS,
  openInstagramApp,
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
  const [manualSteps, setManualSteps] = useState<readonly string[] | null>(null);

  const caption = buildMatchShareCaption(payload);
  const fileName = `footballer-${payload.playerName.toLowerCase().replace(/\s+/g, "-")}.png`;

  const generateImage = useCallback(async () => {
    setIsGenerating(true);
    setErrorMessage(null);
    setStatusMessage(null);
    setManualSteps(null);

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
      setErrorMessage("Nao foi possivel gerar o card. Tente novamente.");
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
    setManualSteps(MANUAL_INSTAGRAM_STORY_STEPS);
    setStatusMessage("Card salvo! Siga os passos abaixo para postar nos Stories.");
  };

  const handleShare = async () => {
    if (!imageBlob) {
      return;
    }
    setIsSharing(true);
    setErrorMessage(null);
    try {
      const result = await shareMatchImageBestEffort(imageBlob, fileName);
      if (result.type === "cancelled") {
        return;
      }
      if (result.type === "manual") {
        setManualSteps(result.steps);
      } else {
        setManualSteps(null);
      }
      setStatusMessage(result.message);
    } catch {
      setErrorMessage("Nao foi possivel compartilhar. Tente baixar o PNG.");
    } finally {
      setIsSharing(false);
    }
  };

  const handleOpenInstagram = () => {
    if (imageBlob) {
      downloadMatchShareImage(imageBlob, fileName);
      setManualSteps(MANUAL_INSTAGRAM_STORY_STEPS);
    }
    openInstagramApp();
    setStatusMessage("Instagram aberto. Escolha o card na galeria dentro dos Stories.");
  };

  const handleCopyCaption = async () => {
    try {
      await copyMatchShareCaption(caption);
      setStatusMessage("Legenda copiada para a area de transferencia.");
    } catch {
      setErrorMessage("Nao foi possivel copiar a legenda.");
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md gap-0 overflow-hidden p-0 sm:max-w-lg">
        <DialogHeader className="space-y-1 border-b border-border/60 px-5 py-4 text-left">
          <DialogTitle className="flex items-center gap-2 font-display text-lg">
            <Sparkles className="h-5 w-5 text-primary" aria-hidden />
            Compartilhar nos Stories
          </DialogTitle>
          <DialogDescription>
            Pela web, a imagem nao entra sozinha no Instagram. Salve o card e publique manualmente
            nos Stories.
          </DialogDescription>
        </DialogHeader>

        <div className="bg-muted/20 px-5 py-4">
          <div className="relative mx-auto aspect-[9/16] w-full max-w-[220px] overflow-hidden rounded-2xl border border-primary/25 bg-background shadow-lg shadow-primary/10">
            {isGenerating ? (
              <div className="flex h-full flex-col items-center justify-center gap-2 text-xs text-muted-foreground">
                <Loader2 className="h-6 w-6 animate-spin text-primary" aria-hidden />
                Gerando card...
              </div>
            ) : null}
            {!isGenerating && previewUrl ? (
              <img
                src={previewUrl}
                alt="Preview do card para compartilhar"
                className="h-full w-full object-cover"
              />
            ) : null}
            {!isGenerating && !previewUrl ? (
              <div className="flex h-full items-center justify-center px-4 text-center text-xs text-muted-foreground">
                Preview indisponivel
              </div>
            ) : null}
          </div>
        </div>

        <div className="space-y-3 px-5 pb-5">
          {manualSteps ? <MatchShareSteps steps={manualSteps} /> : null}

          <Button
            type="button"
            className="h-11 w-full gap-2 bg-gradient-to-r from-primary via-primary to-emerald-400 font-semibold text-primary-foreground shadow-md shadow-primary/25 hover:opacity-95"
            onClick={() => void handleShare()}
            disabled={!imageBlob || isGenerating || isSharing}
          >
            {isSharing ? (
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
            ) : (
              <Share2 className="h-4 w-4" aria-hidden />
            )}
            {canAttemptNativeImageShare() ? "Compartilhar card" : "Salvar e ver passos"}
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

          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="w-full gap-2 text-muted-foreground"
            onClick={handleOpenInstagram}
            disabled={!imageBlob || isGenerating}
          >
            <Instagram className="h-3.5 w-3.5" aria-hidden />
            Abrir Instagram (escolha o card na galeria)
          </Button>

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
