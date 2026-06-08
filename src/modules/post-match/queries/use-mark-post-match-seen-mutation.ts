import { useMutation, useQueryClient } from "@tanstack/react-query";
import { postMatchKeys } from "@/modules/post-match/queries/post-match.keys";
import { markPostMatchExperienceSeen } from "@/modules/post-match/services/post-match.service";

export function useMarkPostMatchSeenMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (experienceId: string) => markPostMatchExperienceSeen(experienceId),
    onSuccess: () => {
      queryClient.setQueryData(postMatchKeys.pending(), null);
    },
  });
}
