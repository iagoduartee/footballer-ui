import { Navigate, useParams } from "react-router-dom";
import { useAuth } from "@/core/auth/AuthContext";
import { APP_ROUTE_PATHS } from "@/core/auth/role-config";
import {
  PlayerProfileView,
  PlayerProfileViewSkeleton,
} from "@/modules/profile/components/player-profile-view";
import { PublicPlayerProfileActions } from "@/modules/profile/components/public-player-profile-actions";
import { usePublicPlayerProfile } from "@/modules/profile/hooks/use-public-player-profile";

export function PlayerPublicProfilePage() {
  const { playerId } = useParams<{ playerId: string }>();
  const { role, profiles } = useAuth();
  const publicProfile = usePublicPlayerProfile(playerId);

  const ownPlayerId = profiles?.player?.id;

  if (role === "player" && ownPlayerId && playerId === ownPlayerId) {
    return <Navigate to={APP_ROUTE_PATHS.profile} replace />;
  }

  if (publicProfile.isLoading) {
    return <PlayerProfileViewSkeleton />;
  }

  if (publicProfile.error || !publicProfile.data) {
    return (
      <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="rounded-xl border border-destructive/30 bg-destructive/5 p-6 text-sm text-destructive">
          {publicProfile.error ?? "Não foi possível carregar o perfil."}
        </div>
      </div>
    );
  }

  const { data } = publicProfile;

  const isSameTeamCoach =
    role === "coach" &&
    profiles?.coach?.id != null &&
    data.team?.coach.id === profiles.coach.id;

  return (
    <PlayerProfileView
      data={data}
      historyPlayerId={data.player.id}
      showCoachEvaluationAverages={isSameTeamCoach}
      headerActions={
        <PublicPlayerProfileActions
          targetPlayerId={data.player.id}
          targetPlayerName={data.player.user.name}
          targetTeamCoachId={data.team?.coach.id ?? null}
          targetTeamName={data.team?.name ?? null}
        />
      }
    />
  );
}
