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
import {
  canAttemptNativeImageShare,
  copyMatchShareCaption,
  downloadMatchShareImage,
  shareMatchImageBestEffort,
} from "@/modules/match/services/match-share-image.service";
import {
  getSocialCardAspect,
  getSocialCardFormatLabel,
} from "@/modules/media-studio/services/social-card-canvas.utils";
import {
  buildSocialCardCaption,
  buildSocialCardFileName,
  createSocialCardImage,
  type TeamCardLayout,
} from "@/modules/media-studio/services/social-card-image.service";
import type {
  SocialCardFormat,
  SocialCardPayload,
} from "@/modules/media-studio/types/social-card.types";

type SocialCardPreviewModalProps = {
  readonly open: boolean;
  readonly onOpenChange: (open: boolean) => void;
  readonly title: string;
  readonly description: string;
  readonly payload: SocialCardPayload | null;
  readonly isLoading?: boolean;
  readonly unavailableMessage?: string | null;
  readonly teamOptions?: readonly {
    readonly id: string;
    readonly name: string;
    readonly matchesPlayed: number;
  }[];
  readonly selectedTeamId?: string | null;
  readonly onTeamChange?: (teamId: string) => void;
};

export function SocialCardPreviewModal({
  open,
  onOpenChange,
  title,
  description,
  payload,
  isLoading = false,
  unavailableMessage = null,
  teamOptions,
  selectedTeamId,
  onTeamChange,
}: SocialCardPreviewModalProps) {
  const [format, setFormat] = useState<SocialCardFormat>("story");
  const [teamLayout, setTeamLayout] = useState<TeamCardLayout>("classic");
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [imageBlob, setImageBlob] = useState<Blob | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isSharing, setIsSharing] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const caption = payload
    ? buildSocialCardCaption(
        payload,
        payload.type === "team-performance" ? { teamLayout } : undefined,
      )
    : "";
  const fileName = payload ? buildSocialCardFileName(payload) : "footballer-card.png";

  const generateImage = useCallback(async () => {
    if (!payload) {
      return;
    }

    setIsGenerating(true);
    setErrorMessage(null);
    setStatusMessage(null);

    try {
      const blob = await createSocialCardImage(
        payload,
        format,
        payload.type === "team-performance" ? { teamLayout } : undefined,
      );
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
  }, [payload, format, teamLayout]);

  useEffect(() => {
    if (!open || !payload) {
      return;
    }
    void generateImage();
  }, [open, payload, generateImage]);

  useEffect(() => {
    return () => {
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);

  useEffect(() => {
    if (!open) {
      setFormat("story");
      setTeamLayout("classic");
      setStatusMessage(null);
      setErrorMessage(null);
      setPreviewUrl(null);
      setImageBlob(null);
    }
  }, [open]);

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

  const showSpinner = isLoading || isGenerating;
  const canRender = payload != null && !unavailableMessage;
  const hasTeamPicker = Boolean(teamOptions && teamOptions.length > 1 && onTeamChange);
  const chromeReserve =
    payload?.type === "team-performance"
      ? hasTeamPicker
        ? "26rem"
        : "22rem"
      : "18.5rem";

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className={shareCardDialogClassName}>
        <div className="min-h-0 overflow-y-auto">
          <DialogHeader className="space-y-1 border-b border-border/60 px-5 py-3 pr-10 text-left">
            <DialogTitle className="flex items-center gap-2 font-display text-lg">
              <Sparkles className="h-5 w-5 text-primary" aria-hidden />
              {title}
            </DialogTitle>
            <DialogDescription>{description}</DialogDescription>
          </DialogHeader>

          <div className="grid grid-cols-2 gap-2 border-b border-border/60 px-5 py-2 sm:flex sm:flex-wrap sm:justify-center">
            {(["story", "feed"] as const).map((item) => (
              <Button
                key={item}
                type="button"
                size="sm"
                variant={format === item ? "default" : "outline"}
                className="w-full sm:w-auto"
                onClick={() => setFormat(item)}
                disabled={!canRender || showSpinner}
              >
                {getSocialCardFormatLabel(item)}
              </Button>
            ))}
            {payload?.type === "team-performance"
              ? ([{ id: "classic" as const, label: "Clássico" }] as const).map((item) => (
                  <Button
                    key={item.id}
                    type="button"
                    size="sm"
                    variant={teamLayout === item.id ? "default" : "outline"}
                    className="w-full sm:w-auto"
                    onClick={() => setTeamLayout(item.id)}
                    disabled={!canRender || showSpinner}
                  >
                    {item.label}
                  </Button>
                ))
              : null}
          </div>

          {hasTeamPicker && onTeamChange ? (
            <div className="border-b border-border/60 px-5 py-2">
              <label
                htmlFor="media-card-team-select"
                className="mb-1.5 block text-xs font-medium text-muted-foreground"
              >
                Selecione o time
              </label>
              <select
                id="media-card-team-select"
                className="h-10 w-full rounded-lg border border-border bg-card px-3 text-sm"
                value={selectedTeamId ?? ""}
                onChange={(event) => onTeamChange(event.target.value)}
                disabled={showSpinner}
              >
                {teamOptions?.map((team) => (
                  <option key={team.id} value={team.id}>
                    {team.name} ({team.matchesPlayed} jogos)
                  </option>
                ))}
              </select>
            </div>
          ) : null}

          <div className="bg-muted/20 px-5 py-3">
            <ShareCardPreviewFrame
              aspectRatio={getSocialCardAspect(format)}
              chromeReserve={chromeReserve}
              className="rounded-2xl border border-white/10 bg-black shadow-2xl"
            >
              {showSpinner ? (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-xs text-muted-foreground">
                  <Loader2 className="h-6 w-6 animate-spin text-primary" aria-hidden />
                  Gerando card...
                </div>
              ) : null}
              {!showSpinner && previewUrl ? (
                <img
                  src={previewUrl}
                  alt="Visualização do card para compartilhar"
                  className="absolute inset-0 h-full w-full object-cover"
                />
              ) : null}
              {!showSpinner && !previewUrl ? (
                <div className="absolute inset-0 flex items-center justify-center px-4 text-center text-xs text-muted-foreground">
                  {unavailableMessage ?? "Visualização indisponível"}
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
            disabled={!imageBlob || showSpinner || !canRender}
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
              disabled={!imageBlob || showSpinner}
            >
              <Download className="h-4 w-4" aria-hidden />
              Baixar PNG
            </Button>
            <Button
              type="button"
              variant="outline"
              className="gap-2"
              onClick={() => void handleCopyCaption()}
              disabled={showSpinner || !canRender}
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
