import {
  CoachProfileView,
  CoachProfileViewSkeleton,
} from "@/modules/profile/components/coach-profile-view";
import { CoachProfileManagementActions } from "@/modules/profile/components/coach-profile-management-actions";
import { useCoachProfile } from "@/modules/profile/hooks/useCoachProfile";

export function CoachProfile() {
  const { data, isLoading, error } = useCoachProfile();

  if (isLoading) {
    return <CoachProfileViewSkeleton />;
  }

  if (error || !data) {
    return (
      <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="rounded-xl border border-destructive/30 bg-destructive/5 p-6 text-sm text-destructive">
          {error ?? "Nao foi possivel carregar o perfil."}
        </div>
      </div>
    );
  }

  return (
    <CoachProfileView
      data={data}
      showInternalInsights
      headerActions={<CoachProfileManagementActions />}
    />
  );
}
