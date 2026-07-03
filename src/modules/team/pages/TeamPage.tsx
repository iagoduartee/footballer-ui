import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  LogOut,
  Trophy,
  Calendar,
  User as UserIcon,
  MapPin,
  ShieldCheck,
  ImageIcon,
  Pencil,
  Palette,
} from "lucide-react";
import { toast } from "sonner";
import { EntityLink } from "@/shared/components/navigation/entity-link";
import { entityPaths } from "@/shared/navigation/entity-paths";
import { MembersTable } from "@/components/MembersTable";
import { Button } from "@/shared/components/ui/button";
import { FeedbackBox, type FeedbackVariant } from "@/shared/components/FeedbackBox";
import { useAuth } from "@/core/auth/AuthContext";
import { useTeamPageData } from "@/modules/team/hooks/useTeamPageData";
import { removeCoachTeamPlayer } from "@/modules/team/services/coach-my-team.service";
import {
  getTeamBranding,
  teamAvatarStyle,
  teamBannerCoverStyle,
} from "@/modules/team/lib/team-branding";
import { TeamBrandingModal } from "@/modules/team/components/TeamBrandingModal";
import {
  MatchPosterModal,
  type PreMatchPosterData,
} from "@/modules/team/components/MatchPosterModal";
import { EditTeamDialog, type EditableTeamInfo } from "@/modules/team/components/EditTeamDialog";
import {
  CoachPlayerEvaluations,
  RecruitPlayers,
  TeamRecentMatches,
} from "@/modules/team/components/CoachTeamExtras";
import {
  MOCK_TEAM_RECENT_MATCHES,
  resolveMockUpcomingMatches,
} from "@/modules/team/data/team-page-mock-data";
import { formatMatchDate } from "@/shared/utils";
import { cn } from "@/shared/utils";
import { ProfileEntityBanner } from "@/shared/components/profile-entity-banner";

export function TeamPage() {
  const navigate = useNavigate();
  const { role, user } = useAuth();
  const [confirming, setConfirming] = useState(false);
  const { data: team, isLoading, error, refetch } = useTeamPageData();
  const [removingPlayerId, setRemovingPlayerId] = useState<string | null>(null);
  const [removeError, setRemoveError] = useState<string | null>(null);
  const [posterData, setPosterData] = useState<PreMatchPosterData | null>(null);
  const [editOpen, setEditOpen] = useState(false);
  const [brandingOpen, setBrandingOpen] = useState(false);
  const [teamInfo, setTeamInfo] = useState<EditableTeamInfo | null>(null);
  const [feedback, setFeedback] = useState<{
    variant: FeedbackVariant;
    title: string;
    description?: string;
  } | null>(null);

  const isCoach = role === "coach";

  const handleLeave = () => {
    if (!confirming) {
      setConfirming(true);
      return;
    }
    navigate("/");
  };

  const handleRemovePlayer = async (rosterPlayerId: string) => {
    setRemoveError(null);
    setRemovingPlayerId(rosterPlayerId);
    try {
      await removeCoachTeamPlayer(rosterPlayerId);
      await refetch();
    } catch (e) {
      setRemoveError(e instanceof Error ? e.message : "Não foi possível remover o jogador.");
    } finally {
      setRemovingPlayerId(null);
    }
  };

  const displayInfo = useMemo(() => {
    if (!team) return null;
    if (teamInfo) return teamInfo;
    return {
      name: team.name,
      city: team.city?.trim() ?? "",
      state: team.state?.trim() ?? "",
      description: team.about?.trim() ?? "",
    };
  }, [team, teamInfo]);

  const branding = displayInfo ? getTeamBranding(team) : null;
  const upcoming = useMemo(
    () => (displayInfo ? resolveMockUpcomingMatches(displayInfo.name) : []),
    [displayInfo],
  );

  if (isLoading) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="rounded-xl border border-border bg-card p-6 text-sm text-muted-foreground">
          Carregando time...
        </div>
      </div>
    );
  }

  if (error || !team || !displayInfo || !branding) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="rounded-xl border border-destructive/30 bg-destructive/5 p-6 text-sm text-destructive">
          {error ?? "Não foi possível carregar o time."}
        </div>
      </div>
    );
  }

  const shortName = displayInfo.name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase() ?? "")
    .join("");

  const locationLabel =
    displayInfo.city && displayInfo.state
      ? `${displayInfo.city}, ${displayInfo.state.toUpperCase()}`
      : null;

  const aboutText = displayInfo.description.trim();
  const showAboutSection = Boolean(aboutText);

  return (
    <div className="mx-auto min-w-0 max-w-6xl overflow-x-hidden px-4 py-6 sm:px-6 lg:px-8">
      {feedback ? (
        <div className="mb-4">
          <FeedbackBox
            variant={feedback.variant}
            title={feedback.title}
            description={feedback.description}
            onDismiss={() => setFeedback(null)}
          />
        </div>
      ) : null}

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
              {displayInfo.name}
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
        actions={
          <>
            {isCoach ? (
              <>
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full sm:w-auto"
                  onClick={() => setBrandingOpen(true)}
                >
                  <Palette className="mr-1.5 h-3.5 w-3.5" aria-hidden />
                  Configurar identidade visual
                </Button>
                <Button variant="outline" size="sm" className="w-full sm:w-auto" onClick={() => setEditOpen(true)}>
                  <Pencil className="mr-1.5 h-3.5 w-3.5" aria-hidden />
                  Editar time
                </Button>
              </>
            ) : null}
            {!isCoach ? (
              <Button
                variant="outline"
                onClick={handleLeave}
                className="w-full border-destructive/40 text-destructive hover:bg-destructive/10 hover:text-destructive sm:w-auto"
              >
                <LogOut className="mr-2 h-4 w-4" aria-hidden />
                {confirming ? "Clique novamente para confirmar" : "Sair do time"}
              </Button>
            ) : null}
          </>
        }
        footer={
          showAboutSection ? (
            <div className="border-t border-border pt-4">
              <h2 className="font-display text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                Sobre o clube
              </h2>
              <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted-foreground">{aboutText}</p>
            </div>
          ) : undefined
        }
      />

      {isCoach ? (
        <div className="mb-6 grid gap-4 lg:grid-cols-2">
          <CoachPlayerEvaluations members={team.players} />
          <TeamRecentMatches matches={MOCK_TEAM_RECENT_MATCHES} />

          <RecruitPlayers
            excludePlayerIds={team.players.map((player) => player.id)}
            onInvite={(player) => {
              setFeedback({
                variant: "success",
                title: `Convite enviado para ${player.player.user.name}`,
                description: "Mock — integração com API de convite pendente.",
              });
            }}
          />

          <section className="overflow-hidden rounded-xl border border-border bg-card lg:col-span-2">
            <header className="flex items-center justify-between gap-3 border-b border-border bg-muted/30 px-4 py-2.5">
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-primary" aria-hidden />
                <h3 className="font-display text-sm font-semibold uppercase tracking-wider">
                  Próximas partidas
                </h3>
              </div>
              <span className="text-[11px] text-muted-foreground">{upcoming.length} agendadas</span>
            </header>
            {upcoming.length === 0 ? (
              <p className="p-4 text-center text-xs text-muted-foreground">
                Nenhuma partida agendada.
              </p>
            ) : (
              <ul className="divide-y divide-border">
                {upcoming.map((match) => (
                  <li key={match.id} className="flex items-center justify-between gap-3 px-4 py-2.5">
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium">
                        {match.teamA} <span className="text-muted-foreground">vs</span> {match.teamB}
                      </p>
                      <p className="mt-0.5 inline-flex items-center gap-2 text-[11px] text-muted-foreground">
                        <Calendar className="h-3 w-3" aria-hidden />
                        {formatMatchDate(match.date)}
                        <span aria-hidden>·</span>
                        <MapPin className="h-3 w-3" aria-hidden />
                        {match.venue}
                      </p>
                    </div>
                    <Button
                      size="sm"
                      variant="outline"
                      className="h-8 shrink-0 text-xs"
                      onClick={() =>
                        setPosterData({
                          tournamentName: match.tournamentName,
                          teamA: match.teamA,
                          teamB: match.teamB,
                          date: match.date,
                          time: match.time,
                          venue: match.venue,
                        })
                      }
                    >
                      <ImageIcon className="mr-1 h-3.5 w-3.5" aria-hidden />
                      Gerar poster
                    </Button>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>
      ) : null}

      <div className="mb-3 flex items-center justify-between gap-3">
        <h2 className="font-display text-lg font-semibold uppercase tracking-wider">Elenco</h2>
        {isCoach ? (
          <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
            <ShieldCheck className="h-3.5 w-3.5 shrink-0" aria-hidden />
            Gerenciando como{" "}
            <span className="font-medium text-foreground">{user?.name ?? team.coach.user.name}</span>
          </span>
        ) : (
          <span className="text-xs text-muted-foreground">
            Dono: <span className="font-medium text-foreground">{team.owner.name}</span>
          </span>
        )}
      </div>
      {removeError ? (
        <div className="mb-3 rounded-lg border border-destructive/30 bg-destructive/5 px-3 py-2 text-sm text-destructive">
          {removeError}
        </div>
      ) : null}
      <MembersTable
        members={team.players}
        onRemovePlayer={isCoach ? handleRemovePlayer : undefined}
        removingPlayerId={removingPlayerId}
      />

      <MatchPosterModal
        open={posterData !== null}
        onOpenChange={(open) => !open && setPosterData(null)}
        data={posterData}
      />

      <EditTeamDialog
        open={editOpen}
        onOpenChange={setEditOpen}
        initial={displayInfo}
        onSave={(data) => {
          setTeamInfo(data);
          toast.success("Informações atualizadas localmente", {
            description: "Mock — persistência no backend pendente.",
          });
        }}
      />

      {team ? (
        <TeamBrandingModal
          open={brandingOpen}
          onOpenChange={setBrandingOpen}
          teamName={displayInfo.name}
          shortName={shortName || "TM"}
          playerCount={team.players.length}
          initial={{
            primaryColor: team.primaryColor ?? null,
            secondaryColor: team.secondaryColor ?? null,
            accentColor: team.accentColor ?? null,
          }}
          onSaved={() => void refetch()}
        />
      ) : null}
    </div>
  );
}
