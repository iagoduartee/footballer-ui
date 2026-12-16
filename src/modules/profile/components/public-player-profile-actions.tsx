import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Check, Send, UserPlus } from "lucide-react";
import { ApiError } from "@/core/api/errors";
import { useAuth } from "@/core/auth/AuthContext";
import { createCoachTeamInvitation } from "@/modules/dashboard/services/coach-team-invitations.service";
import { teamKeys } from "@/modules/team/queries/team.keys";
import { getCoachMyTeam } from "@/modules/team/services/coach-my-team.service";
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
  readonly targetTeamName: string | null;
};

export function PublicPlayerProfileActions({
  targetPlayerId,
  targetPlayerName,
  targetTeamCoachId,
  targetTeamName,
}: PublicPlayerProfileActionsProps) {
  const { role, profiles } = useAuth();
  const [inviteOpen, setInviteOpen] = useState(false);
  const [inviteMessage, setInviteMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [inviteSent, setInviteSent] = useState(false);

  const coachProfileId = profiles?.coach?.id ?? null;
  const isCoach = role === "coach";
  const coachTeamQuery = useQuery({
    queryKey: [...teamKeys.all, "mine"],
    queryFn: getCoachMyTeam,
    enabled: isCoach,
    staleTime: 30_000,
    retry: (failureCount, error) => {
      if (error instanceof ApiError && (error.status === 404 || error.status === 401)) {
        return false;
      }
      return failureCount < 1;
    },
  });
  const isOnCoachRoster =
    coachTeamQuery.data?.players.some((player) => player.id === targetPlayerId) ?? false;
  const isSameTeamCoach =
    coachProfileId != null && targetTeamCoachId === coachProfileId;
  const isOnCoachTeam = isCoach && (isOnCoachRoster || isSameTeamCoach);
  const membershipKnown =
    !isCoach || coachTeamQuery.isSuccess || coachTeamQuery.isError || isSameTeamCoach;
  const teamName = (coachTeamQuery.data?.name ?? targetTeamName)?.trim() ?? "";
  const alreadyOnTeamMessage = teamName
    ? `Este jogador já atua no ${teamName}.`
    : "Este jogador já atua no seu time.";
  const canInvite = isCoach && membershipKnown && !isOnCoachTeam;

  const handleSendInvite = async () => {
    setIsSubmitting(true);
    setSubmitError(null);
    try {
      await createCoachTeamInvitation({
        playerProfileId: targetPlayerId,
        message: inviteMessage.trim(),
      });
      setInviteSent(true);
      setInviteOpen(false);
      setInviteMessage("");
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Não foi possível enviar o convite.";
      setSubmitError(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <div className="flex flex-wrap items-center gap-2">
        {isOnCoachTeam ? (
          <p className="inline-flex items-center gap-1.5 text-sm text-muted-foreground">
            <Check className="h-3.5 w-3.5 shrink-0" aria-hidden />
            {alreadyOnTeamMessage}
          </p>
        ) : null}
        {canInvite ? (
          <Button
            type="button"
            size="sm"
            onClick={() => setInviteOpen(true)}
            disabled={inviteSent}
            className="rounded-full bg-primary px-4 font-semibold text-primary-foreground shadow-[0_8px_24px_-8px_color-mix(in_oklab,var(--primary)_60%,transparent)] hover:bg-primary/90"
          >
            {inviteSent ? (
              <Check className="mr-1.5 h-3.5 w-3.5" />
            ) : (
              <Send className="mr-1.5 h-3.5 w-3.5" />
            )}
            {inviteSent ? "Convite enviado" : "Convidar para o time"}
          </Button>
        ) : null}

        {role === "player" ? (
          <Button type="button" size="sm" variant="outline" disabled className="rounded-full">
            <UserPlus className="mr-1.5 h-3.5 w-3.5" />
            Adicionar amigo
          </Button>
        ) : null}
      </div>

      {canInvite ? (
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
            {submitError ? <p className="text-sm text-destructive">{submitError}</p> : null}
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
      ) : null}
    </>
  );
}
