import {
  PlayerProfileView,
  PlayerProfileViewSkeleton,
} from "@/modules/profile/components/player-profile-view";
import { useProfile } from "@/modules/profile/hooks/useProfile";

export function PlayerProfile() {
  const { data, isLoading, error } = useProfile();

  if (isLoading) {
    return <PlayerProfileViewSkeleton />;
  }

  if (error || !data) {
    return (
      <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="rounded-xl border border-destructive/30 bg-destructive/5 p-6 text-sm text-destructive">
          {error ?? "Não foi possível carregar o perfil."}
        </div>
      </div>
    );
  }

  return <PlayerProfileView data={data} />;
}
