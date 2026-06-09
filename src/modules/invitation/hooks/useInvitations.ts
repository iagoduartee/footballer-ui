import { useCallback, useEffect, useMemo, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { normalizeApiError } from "@/core/api/errors";
import { invitationKeys } from "@/modules/invitation/queries/invitation.keys";
import type { InviteStatus } from "@/shared/types";
import {
  acceptTeamInvitation,
  declineTeamInvitation,
  getMyTeamInvitations,
  mergeInviteWithMutation,
  type Invite,
} from "@/modules/invitation/services/invitations.service";

export type InvitationFeedback = {
  variant: "success" | "error" | "warning" | "info";
  title: string;
  description?: string;
};

export function useInvitations() {
  const queryClient = useQueryClient();
  const [invites, setInvites] = useState<Invite[]>([]);
  const [active, setActive] = useState<InviteStatus>("PENDING");
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [actionLoadingId, setActionLoadingId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<InvitationFeedback | null>(null);

  useEffect(() => {
    let mounted = true;

    (async () => {
      try {
        const data = await getMyTeamInvitations();
        if (!mounted) return;
        setInvites(data);
        setError(null);
      } catch (fetchError) {
        if (!mounted) return;
        setError(
          fetchError instanceof Error
            ? fetchError.message
            : "Não foi possível carregar os convites.",
        );
      } finally {
        if (mounted) {
          setIsLoading(false);
        }
      }
    })();

    return () => {
      mounted = false;
    };
  }, []);

  const counts = useMemo(
    () => ({
      PENDING: invites.filter((i) => i.status === "PENDING").length,
      ACCEPTED: invites.filter((i) => i.status === "ACCEPTED").length,
      REJECTED: invites.filter((i) => i.status === "REJECTED").length,
    }),
    [invites],
  );

  const filtered = useMemo(() => invites.filter((i) => i.status === active), [invites, active]);

  const clearFeedback = useCallback(() => setFeedback(null), []);

  const acceptInvitation = useCallback(async (invitationId: string) => {
    setActionLoadingId(invitationId);
    try {
      const mutation = await acceptTeamInvitation(invitationId);
      let teamName = "";
      setInvites((arr) => {
        const prev = arr.find((i) => i.id === invitationId);
        if (!prev) return arr;
        teamName = prev.team.name;
        const merged = mergeInviteWithMutation(prev, mutation);
        return arr.map((i) => (i.id === invitationId ? merged : i));
      });
      setFeedback({
        variant: "success",
        title: "Convite aceito",
        description: teamName
          ? `Você aceitou o convite de ${teamName}.`
          : "Você aceitou o convite.",
      });
      void queryClient.invalidateQueries({ queryKey: invitationKeys.pendingCount() });
    } catch (err) {
      const apiErr = normalizeApiError(err);
      setFeedback({
        variant: "error",
        title: "Não foi possível aceitar o convite",
        description: apiErr.message,
      });
    } finally {
      setActionLoadingId(null);
    }
  }, []);

  const declineInvitation = useCallback(async (invitationId: string) => {
    setActionLoadingId(invitationId);
    try {
      const mutation = await declineTeamInvitation(invitationId);
      let teamName = "";
      setInvites((arr) => {
        const prev = arr.find((i) => i.id === invitationId);
        if (!prev) return arr;
        teamName = prev.team.name;
        const merged = mergeInviteWithMutation(prev, mutation);
        return arr.map((i) => (i.id === invitationId ? merged : i));
      });
      setFeedback({
        variant: "success",
        title: "Convite recusado",
        description: teamName
          ? `Você recusou o convite de ${teamName}.`
          : "Você recusou o convite.",
      });
      void queryClient.invalidateQueries({ queryKey: invitationKeys.pendingCount() });
    } catch (err) {
      const apiErr = normalizeApiError(err);
      setFeedback({
        variant: "error",
        title: "Não foi possível recusar o convite",
        description: apiErr.message,
      });
    } finally {
      setActionLoadingId(null);
    }
  }, []);

  return {
    invites,
    active,
    setActive,
    filtered,
    counts,
    isLoading,
    error,
    actionLoadingId,
    feedback,
    clearFeedback,
    acceptInvitation,
    declineInvitation,
  };
}
