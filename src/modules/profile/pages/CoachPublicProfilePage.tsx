import { Navigate, useParams } from "react-router-dom";
import { useAuth } from "@/core/auth/AuthContext";
import { APP_ROUTE_PATHS } from "@/core/auth/role-config";
import {
  CoachProfileView,
  CoachProfileViewSkeleton,
} from "@/modules/profile/components/coach-profile-view";
import { usePublicCoachProfile } from "@/modules/profile/hooks/use-public-coach-profile";

export function CoachPublicProfilePage() {
  const { coachId } = useParams<{ coachId: string }>();
  const { role, profiles } = useAuth();
  const publicProfile = usePublicCoachProfile(coachId);

  const ownCoachId = profiles?.coach?.id;

  if (role === "coach" && ownCoachId && coachId === ownCoachId) {
    return <Navigate to={APP_ROUTE_PATHS.profile} replace />;
  }

  if (publicProfile.isLoading) {
    return <CoachProfileViewSkeleton />;
  }

  if (publicProfile.error || !publicProfile.data) {
    return (
      <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="rounded-xl border border-destructive/30 bg-destructive/5 p-6 text-sm text-destructive">
          {publicProfile.error ?? "Nao foi possivel carregar o perfil."}
        </div>
      </div>
    );
  }

  return <CoachProfileView data={publicProfile.data} />;
}
