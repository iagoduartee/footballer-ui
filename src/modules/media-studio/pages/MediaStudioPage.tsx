import { useEffect, useMemo, useState } from "react";
import { BarChart3, Sparkles, Trophy, Users } from "lucide-react";
import { useAuth } from "@/core/auth/AuthContext";
import {
  MediaCardGridTile,
  type MediaCardDefinition,
} from "@/modules/media-studio/components/media-card-tiles";
import { SocialCardPreviewModal } from "@/modules/media-studio/components/social-card-preview-modal";
import {
  useLastMatchMediaCardQuery,
  useMediaCardTeamsQuery,
  useTeamPerformanceMediaCardQuery,
} from "@/modules/media-studio/queries/use-media-card-queries";
import { mapTeamPerformanceApiToPayload } from "@/modules/media-studio/services/team-performance-card.service";
import type { SocialCardPayload, SocialCardType } from "@/modules/media-studio/types/social-card.types";
import {
  buildCareerStatsCardPayload,
  isCareerStatsCardAvailable,
} from "@/modules/media-studio/utils/build-career-stats-payload";
import { buildPostMatchSharePayload } from "@/modules/post-match/utils/build-post-match-share-payload";
import { usePlayerProfileQuery } from "@/modules/profile/queries/usePlayerProfileQuery";
import { toOpponentShort } from "@/shared/utils";

const CARDS: readonly MediaCardDefinition[] = [
  {
    id: "career-stats",
    title: "Estatísticas de Carreira",
    subtitle: "Gols, assistências e nota média",
    icon: BarChart3,
    gradient: "from-emerald-500/30 via-emerald-500/5 to-transparent",
    accent: "text-emerald-300",
    section: "player",
  },
  {
    id: "last-match",
    title: "Última Partida",
    subtitle: "Placar, nota e destaques",
    icon: Trophy,
    gradient: "from-white/10 via-white/5 to-transparent",
    accent: "text-white",
    section: "player",
  },
  {
    id: "team-performance",
    title: "Desempenho no Time",
    subtitle: "Suas stats por clube",
    icon: Users,
    gradient: "from-violet-500/25 via-violet-500/5 to-transparent",
    accent: "text-violet-300",
    section: "team",
  },
];

export function MediaStudioPage() {
  const { role } = useAuth();
  const profileQuery = usePlayerProfileQuery();
  const lastMatchQuery = useLastMatchMediaCardQuery(role === "player");
  const teamsQuery = useMediaCardTeamsQuery(role === "player");

  const [activeCard, setActiveCard] = useState<SocialCardType | null>(null);
  const [selectedTeamId, setSelectedTeamId] = useState<string | null>(null);
  const teamPerformanceQuery = useTeamPerformanceMediaCardQuery(
    selectedTeamId,
    activeCard === "team-performance" && selectedTeamId != null,
  );

  const teams = teamsQuery.data ?? [];
  const defaultTeamId = teams[0]?.id ?? null;

  const careerAvailable = profileQuery.data
    ? isCareerStatsCardAvailable(profileQuery.data)
    : false;
  const lastMatchAvailable = lastMatchQuery.data != null;
  const teamCardAvailable = teams.length > 0;

  const modalPayload = useMemo((): SocialCardPayload | null => {
    if (!activeCard) return null;

    if (activeCard === "career-stats" && profileQuery.data && careerAvailable) {
      return {
        type: "career-stats",
        data: buildCareerStatsCardPayload(profileQuery.data),
      };
    }

    if (activeCard === "last-match" && lastMatchQuery.data) {
      return {
        type: "last-match",
        data: buildPostMatchSharePayload(lastMatchQuery.data),
      };
    }

    if (activeCard === "team-performance" && teamPerformanceQuery.data) {
      return {
        type: "team-performance",
        data: mapTeamPerformanceApiToPayload(
          teamPerformanceQuery.data,
          toOpponentShort(teamPerformanceQuery.data.team.name),
        ),
      };
    }

    return null;
  }, [
    activeCard,
    profileQuery.data,
    careerAvailable,
    lastMatchQuery.data,
    teamPerformanceQuery.data,
  ]);

  const modalLoading =
    activeCard === "career-stats"
      ? profileQuery.isLoading
      : activeCard === "last-match"
        ? lastMatchQuery.isLoading
        : activeCard === "team-performance"
          ? teamsQuery.isLoading || teamPerformanceQuery.isLoading
          : false;

  const modalUnavailableMessage = (() => {
    if (!activeCard) return null;
    if (activeCard === "career-stats" && !careerAvailable && !profileQuery.isLoading) {
      return "Jogue partidas para gerar este card.";
    }
    if (activeCard === "last-match" && !lastMatchAvailable && !lastMatchQuery.isLoading) {
      return "Nenhuma partida finalizada encontrada.";
    }
    if (activeCard === "team-performance" && !teamCardAvailable && !teamsQuery.isLoading) {
      return "Jogue partidas com um time para gerar este card.";
    }
    return null;
  })();

  const openCard = (cardId: SocialCardType) => {
    setActiveCard(cardId);
    if (cardId === "team-performance") {
      setSelectedTeamId(defaultTeamId);
    }
  };

  useEffect(() => {
    if (activeCard === "team-performance" && selectedTeamId == null && defaultTeamId) {
      setSelectedTeamId(defaultTeamId);
    }
  }, [activeCard, selectedTeamId, defaultTeamId]);

  if (role !== "player") {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 text-center">
        <Sparkles className="mx-auto h-10 w-10 text-muted-foreground" aria-hidden />
        <h1 className="mt-3 font-display text-2xl font-bold">Área do jogador</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Acesse com o perfil de jogador para usar Meus Cards.
        </p>
      </div>
    );
  }

  const playerCards = CARDS.filter((card) => card.section === "player");
  const teamCards = CARDS.filter((card) => card.section === "team");

  const isAvailable = (card: MediaCardDefinition) =>
    card.id === "career-stats"
      ? careerAvailable
      : card.id === "last-match"
        ? lastMatchAvailable
        : teamCardAvailable;

  const isLoading = (cardId: SocialCardType) =>
    cardId === "career-stats"
      ? profileQuery.isLoading
      : cardId === "last-match"
        ? lastMatchQuery.isLoading
        : teamsQuery.isLoading;

  return (
    <div className="mx-auto max-w-3xl px-4 py-6 sm:px-6">
      <div className="mb-8">
        <p className="text-[11px] uppercase tracking-widest text-muted-foreground">Meus Cards</p>
        <h1 className="mt-1 font-display text-3xl font-bold leading-tight">
          Pronto pro Instagram
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Transforme suas stats em cards minimalistas para Stories e Feed.
        </p>
      </div>

      <MediaCardGridSection
        title="Seus cards"
        cards={playerCards}
        isAvailable={isAvailable}
        isLoading={isLoading}
        onOpen={openCard}
      />

      <MediaCardGridSection
        title="Por time"
        cards={teamCards}
        isAvailable={isAvailable}
        isLoading={isLoading}
        onOpen={openCard}
        className="mt-8"
      />

      <SocialCardPreviewModal
        open={activeCard != null}
        onOpenChange={(open) => {
          if (!open) {
            setActiveCard(null);
            setSelectedTeamId(null);
          }
        }}
        title={
          activeCard === "career-stats"
            ? "Estatísticas de Carreira"
            : activeCard === "last-match"
              ? "Última Partida"
              : "Desempenho no Time"
        }
        description="Visual minimalista · Story ou Feed"
        payload={modalPayload}
        isLoading={modalLoading}
        unavailableMessage={modalUnavailableMessage}
        teamOptions={activeCard === "team-performance" ? teams : undefined}
        selectedTeamId={selectedTeamId}
        onTeamChange={setSelectedTeamId}
      />
    </div>
  );
}

type MediaCardGridSectionProps = {
  readonly title: string;
  readonly cards: readonly MediaCardDefinition[];
  readonly isAvailable: (card: MediaCardDefinition) => boolean;
  readonly isLoading: (cardId: SocialCardType) => boolean;
  readonly onOpen: (cardId: SocialCardType) => void;
  readonly className?: string;
};

function MediaCardGridSection({
  title,
  cards,
  isAvailable,
  isLoading,
  onOpen,
  className,
}: MediaCardGridSectionProps) {
  return (
    <section className={className}>
      <h2 className="mb-3 font-display text-sm font-semibold uppercase tracking-wider text-muted-foreground">
        {title}
      </h2>
      <div className="grid grid-cols-3 gap-2 sm:gap-3">
        {cards.map((card) => (
          <MediaCardGridTile
            key={card.id}
            card={card}
            disabled={!isAvailable(card)}
            loading={isLoading(card.id)}
            onOpen={() => onOpen(card.id)}
          />
        ))}
      </div>
    </section>
  );
}
