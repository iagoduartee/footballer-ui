export const invitationKeys = {
  all: ["invitations"] as const,
  mine: () => [...invitationKeys.all, "mine"] as const,
  pendingCount: () => [...invitationKeys.all, "pending-count"] as const,
};
