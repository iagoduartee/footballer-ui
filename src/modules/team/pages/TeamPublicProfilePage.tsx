import { Calendar, MapPin, Trophy, User as UserIcon } from "lucide-react";
import { useParams } from "react-router-dom";
import { MembersTable } from "@/components/MembersTable";
import { EntityLink } from "@/shared/components/navigation/entity-link";
import { entityPaths } from "@/shared/navigation/entity-paths";
import { ProfileEntityBanner } from "@/shared/components/profile-entity-banner";
import { usePublicTeamQuery } from "@/modules/team/queries/usePublicTeamQuery";
import {
  getTeamBranding,
  teamAvatarStyle,
  teamBannerCoverStyle,
} from "@/modules/team/lib/team-branding";
import { cn } from "@/shared/utils";

export function TeamPublicProfilePage() {
  const { teamId } = useParams<{ teamId: string }>();
  const { data: team, isLoading, error } = usePublicTeamQuery(teamId);

  if (isLoading) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="rounded-xl border border-border bg-card p-6 text-sm text-muted-foreground">
          Carregando time...
        </div>
      </div>
    );
  }

  if (error || !team) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="rounded-xl border border-destructive/30 bg-destructive/5 p-6 text-sm text-destructive">
          {error instanceof Error ? error.message : "Não foi possível carregar o time."}
        </div>
      </div>
    );
  }

  const branding = getTeamBranding(team);
  const shortName = team.name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase() ?? "")
    .join("");

  const locationLabel =
    team.city?.trim() && team.state?.trim()
      ? `${team.city.trim()}, ${team.state.trim().toUpperCase()}`
      : null;
  const aboutText = team.about?.trim() ?? "";

  return (
    <div className="mx-auto min-w-0 max-w-6xl overflow-x-hidden px-4 py-6 sm:px-6 lg:px-8">
      <ProfileEntityBanner
        className="mb-6"
        cover={<div className="h-16 w-full" style={teamBannerCoverStyle(branding)} />}
        avatar={
          <div
            className="flex h-20 w-20 items-center justify-center rounded-md font-display text-xl font-bold tracking-wider shadow-inner ring-4 ring-card sm:h-24 sm:w-24"
            style={teamAvatarStyle(branding)}
          >
            {shortName || "TM"}
          </div>
        }
        info={
          <>
            {locationLabel ? (
              <p className="inline-flex items-center gap-1.5 text-xs uppercase tracking-widest text-muted-foreground">
                <MapPin className="h-3 w-3 shrink-0" aria-hidden />
                {locationLabel}
              </p>
            ) : null}
            <h1
              className={cn(
                "font-display text-2xl font-bold leading-tight sm:text-3xl md:text-4xl",
                locationLabel && "mt-0.5",
              )}
            >
              {team.name}
            </h1>
            <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground">
              <span className="inline-flex items-center gap-1.5">
                <UserIcon className="h-3.5 w-3.5 shrink-0" aria-hidden />
                Técnico{" "}
                <EntityLink to={entityPaths.coach(team.coach.id)}>{team.coach.user.name}</EntityLink>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5 shrink-0" aria-hidden />
                Criado em {new Date(team.owner.createdAt).toLocaleDateString("pt-BR")}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Trophy className="h-3.5 w-3.5 shrink-0" aria-hidden />
                {team.players.length} jogadores
              </span>
            </div>
          </>
        }
        footer={
          aboutText ? (
            <div className="border-t border-border pt-4">
              <h2 className="font-display text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                Sobre o clube
              </h2>
              <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted-foreground">{aboutText}</p>
            </div>
          ) : undefined
        }
      />

      <div className="mb-3 flex items-center justify-between gap-3">
        <h2 className="font-display text-lg font-semibold uppercase tracking-wider">Elenco</h2>
        <span className="text-xs text-muted-foreground">
          Dono: <span className="font-medium text-foreground">{team.owner.name}</span>
        </span>
      </div>
      <MembersTable members={team.players} />
    </div>
  );
}
