import { useEffect, useState } from "react";
import { useAuth } from "@/core/auth/AuthContext";
import { PostMatchModal } from "@/modules/post-match/components/post-match-modal";
import { usePostMatchPendingQuery } from "@/modules/post-match/queries/use-post-match-pending-query";
import type { PostMatchExperience } from "@/modules/post-match/types/post-match.types";

const OPEN_DELAY_MS = 600;

export function PostMatchModalGate() {
  const { isAuthenticated, role } = useAuth();
  const isPlayer = role === "player";
  const { data: experience, isSuccess } = usePostMatchPendingQuery(isAuthenticated && isPlayer);
  const [activeExperience, setActiveExperience] = useState<PostMatchExperience | null>(null);
  const [open, setOpen] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!isAuthenticated || !isPlayer) {
      setReady(false);
      return undefined;
    }
    const timerId = window.setTimeout(() => setReady(true), OPEN_DELAY_MS);
    return () => window.clearTimeout(timerId);
  }, [isAuthenticated, isPlayer]);

  useEffect(() => {
    if (ready && isSuccess && experience) {
      setActiveExperience(experience);
      setOpen(true);
    }
  }, [ready, isSuccess, experience]);

  function handleOpenChange(nextOpen: boolean) {
    setOpen(nextOpen);
    if (!nextOpen) {
      setActiveExperience(null);
    }
  }

  if (!activeExperience) {
    return null;
  }

  return (
    <PostMatchModal
      experience={activeExperience}
      open={open}
      onOpenChange={handleOpenChange}
    />
  );
}
