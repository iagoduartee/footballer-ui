import { useMutation, useQueryClient } from "@tanstack/react-query";
import { adminKeys } from "@/modules/backoffice/queries/admin.keys";
import {
  banAdminUser,
  resetAdminUserPassword,
  unbanAdminUser,
  updateAdminUser,
} from "@/modules/backoffice/services/admin.service";
import type { UpdateAdminUserInput } from "@/modules/backoffice/types/admin.types";

export function useUpdateAdminUserMutation(userId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: UpdateAdminUserInput) => updateAdminUser(userId, input),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: adminKeys.userDetail(userId) });
      void queryClient.invalidateQueries({ queryKey: adminKeys.all });
    },
  });
}

export function useBanAdminUserMutation(userId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => banAdminUser(userId),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: adminKeys.userDetail(userId) });
      void queryClient.invalidateQueries({ queryKey: adminKeys.all });
    },
  });
}

export function useUnbanAdminUserMutation(userId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => unbanAdminUser(userId),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: adminKeys.userDetail(userId) });
      void queryClient.invalidateQueries({ queryKey: adminKeys.all });
    },
  });
}

export function useResetAdminUserPasswordMutation(userId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (password: string) => resetAdminUserPassword(userId, password),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: adminKeys.userDetail(userId) });
    },
  });
}
