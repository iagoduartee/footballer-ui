import { useCallback, useEffect, useMemo, useState } from "react";
import { getCoachTeamInvitations } from "@/modules/dashboard/services/coach-team-invitations.service";
import type { Invite } from "@/modules/invitation/services/invitations.service";
import type { InviteStatus } from "@/shared/types";

export function useCoachTeamInvitations() {
  const [invites, setInvites] = useState<Invite[]>([]);
  const [active, setActive] = useState<InviteStatus>("PENDING");
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    const data = await getCoachTeamInvitations();
    setInvites(data);
    setError(null);
  }, []);

  useEffect(() => {
    let mounted = true;

    (async () => {
      try {
        await load();
      } catch (fetchError) {
        if (!mounted) return;
        setError(
          fetchError instanceof Error
            ? fetchError.message
            : "Nao foi possivel carregar os convites.",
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
  }, [load]);

  const refetch = useCallback(async () => {
    try {
      await load();
      setError(null);
    } catch (fetchError) {
      setError(
        fetchError instanceof Error ? fetchError.message : "Nao foi possivel carregar os convites.",
      );
    }
  }, [load]);

  const counts = useMemo(
    () => ({
      PENDING: invites.filter((i) => i.status === "PENDING").length,
      ACCEPTED: invites.filter((i) => i.status === "ACCEPTED").length,
      REJECTED: invites.filter((i) => i.status === "REJECTED").length,
    }),
    [invites],
  );

  const filtered = useMemo(() => invites.filter((i) => i.status === active), [invites, active]);

  return {
    invites,
    active,
    setActive,
    filtered,
    counts,
    isLoading,
    error,
    refetch,
  };
}
