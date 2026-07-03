import { useEffect, useState } from "react";
import { Palette, RotateCcw, Check } from "lucide-react";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/shared/components/ui/dialog";
import { Button } from "@/shared/components/ui/button";
import { TeamBrandingFields } from "@/modules/team/components/TeamBrandingFields";
import {
  brandingDraftsEqual,
  colorsToDraft,
  draftToColors,
  isBrandingDraftValid,
  type TeamBrandingColors,
  type TeamBrandingDraft,
} from "@/modules/team/lib/team-branding";
import { useUpdateTeamBrandingMutation } from "@/modules/team/queries/useUpdateTeamBrandingMutation";

type TeamBrandingModalProps = {
  readonly open: boolean;
  readonly onOpenChange: (open: boolean) => void;
  readonly teamName: string;
  readonly shortName: string;
  readonly playerCount: number;
  readonly initial: TeamBrandingColors;
  readonly onSaved?: () => void;
};

export function TeamBrandingModal({
  open,
  onOpenChange,
  teamName,
  shortName,
  playerCount,
  initial,
  onSaved,
}: TeamBrandingModalProps) {
  const mutation = useUpdateTeamBrandingMutation();
  const [draft, setDraft] = useState<TeamBrandingDraft>(() => colorsToDraft(initial));
  const initialDraft = colorsToDraft(initial);

  useEffect(() => {
    if (open) {
      setDraft(colorsToDraft(initial));
    }
  }, [open, initial]);

  const isDirty = !brandingDraftsEqual(draft, initialDraft);
  const isValid = isBrandingDraftValid(draft);

  const save = async () => {
    if (!isValid) {
      toast.error("Informe cores válidas no formato hexadecimal.");
      return;
    }

    try {
      await mutation.mutateAsync(draftToColors(draft));
      toast.success("Identidade visual atualizada.");
      onSaved?.();
      onOpenChange(false);
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Não foi possível salvar as cores.",
      );
    }
  };

  const reset = async () => {
    try {
      await mutation.mutateAsync({
        primaryColor: null,
        secondaryColor: null,
        accentColor: null,
      });
      toast.success("Identidade visual restaurada.");
      onSaved?.();
      onOpenChange(false);
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Não foi possível restaurar as cores.",
      );
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 font-display">
            <Palette className="h-4 w-4 text-primary" aria-hidden />
            Configurar identidade visual
          </DialogTitle>
          <DialogDescription>
            Escolha as cores do seu time. A cor secundária é opcional — use para gradientes no
            banner.
          </DialogDescription>
        </DialogHeader>

        <TeamBrandingFields
          draft={draft}
          onChange={setDraft}
          teamName={teamName}
          shortName={shortName}
          playerCount={playerCount}
        />

        <DialogFooter className="flex-col gap-2 sm:flex-row sm:justify-between">
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => void reset()}
            disabled={mutation.isPending}
            className="w-full sm:w-auto"
          >
            <RotateCcw className="mr-1.5 h-3.5 w-3.5" aria-hidden />
            Restaurar padrão
          </Button>
          <div className="flex w-full gap-2 sm:w-auto">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              disabled={mutation.isPending}
              className="flex-1 sm:flex-none"
            >
              Cancelar
            </Button>
            <Button
              type="button"
              onClick={() => void save()}
              disabled={!isDirty || !isValid || mutation.isPending}
              className="flex-1 sm:flex-none"
            >
              {mutation.isPending ? (
                "Salvando..."
              ) : (
                <>
                  <Check className="mr-1.5 h-3.5 w-3.5" aria-hidden />
                  Salvar
                </>
              )}
            </Button>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
