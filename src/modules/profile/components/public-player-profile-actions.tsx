import { useState } from "react";
import { Send, UserPlus } from "lucide-react";
import { useAuth } from "@/core/auth/AuthContext";
import { createCoachTeamInvitation } from "@/modules/dashboard/services/coach-team-invitations.service";
import { Button } from "@/shared/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/shared/components/ui/dialog";
import { Textarea } from "@/shared/components/ui/textarea";

type PublicPlayerProfileActionsProps = {
  readonly targetPlayerId: string;
  readonly targetPlayerName: string;
  readonly targetTeamCoachId: string | null;
};

export function PublicPlayerProfileActions({
  targetPlayerId,
  targetPlayerName,
  targetTeamCoachId,
}: PublicPlayerProfileActionsProps) {
  const { role, profiles } = useAuth();
  const [inviteOpen, setInviteOpen] = useState(false);
  const [inviteMessage, setInviteMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const coachProfileId = profiles?.coach?.id ?? null;

  const canInvite =
    role === "coach" &&
    (coachProfileId === null || targetTeamCoachId !== coachProfileId);

  if (role === "coach") {
    if (!canInvite) {
      return null;
    }

    const handleSendInvite = async () => {
      setIsSubmitting(true);
      setSubmitError(null);
      try {
        await createCoachTeamInvitation({
          playerProfileId: targetPlayerId,
          message: inviteMessage.trim(),
        });
        setSubmitSuccess(true);
        setInviteOpen(false);
        setInviteMessage("");
      } catch (error) {
        const message =
          error instanceof Error ? error.message : "Nao foi possivel enviar o convite.";
        setSubmitError(message);
      } finally {
        setIsSubmitting(false);
      }
    };

    return (
      <>
        {submitSuccess ? (
          <span className="text-sm text-muted-foreground">Convite enviado com sucesso.</span>
        ) : null}
        <Button type="button" size="sm" onClick={() => setInviteOpen(true)}>
          <Send className="mr-2 h-4 w-4" aria-hidden />
          Convidar para o clube
        </Button>
        <Dialog
          open={inviteOpen}
          onOpenChange={(open) => {
            setInviteOpen(open);
            if (!open) {
              setSubmitError(null);
            }
          }}
        >
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Convidar {targetPlayerName}</DialogTitle>
              <DialogDescription>
                Envie uma mensagem personalizada para convidar este jogador ao seu clube.
              </DialogDescription>
            </DialogHeader>
            <Textarea
              value={inviteMessage}
              onChange={(event) => setInviteMessage(event.target.value)}
              placeholder="Escreva sua mensagem de convite..."
              rows={4}
            />
            {submitError ? (
              <p className="text-sm text-destructive">{submitError}</p>
            ) : null}
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setInviteOpen(false)}>
                Cancelar
              </Button>
              <Button type="button" onClick={handleSendInvite} disabled={isSubmitting}>
                {isSubmitting ? "Enviando..." : "Enviar convite"}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </>
    );
  }

  if (role === "player") {
    return (
      <Button type="button" size="sm" variant="outline" disabled title="Em breve">
        <UserPlus className="mr-2 h-4 w-4" aria-hidden />
        Adicionar amigo
      </Button>
    );
  }

  return null;
}
