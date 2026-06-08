import { getTeamRoster } from "@/modules/organizer/data/match-rosters";
import type {
  MatchDetails,
  MatchDetailsPlayerPerformance,
} from "@/modules/match/types/match-details.types";
import { toOpponentShort } from "@/shared/utils";

const TEAM_A_ID = "team-fcp";
const TEAM_B_ID = "team-slb";

type PlayerStatSeed = {
  readonly name?: string;
  readonly goals?: number;
  readonly assists?: number;
  readonly yellowCards?: number;
  readonly redCards?: number;
  readonly rating: number;
  readonly isMvp?: boolean;
  readonly coachFeedback?: string;
};

const PORTO_STATS: Record<string, PlayerStatSeed> = {
  "p-fcp-1": { rating: 7.2, coachFeedback: "Seguranca solida entre os postes, distribuicao precisa." },
  "p-fcp-2": { goals: 1, rating: 8.1, coachFeedback: "Leitura defensiva impecavel e saida limpa de bola." },
  "p-fcp-3": { assists: 1, rating: 8.4, coachFeedback: "Excelente movimentacao entre as linhas e transicoes defensivas fortes." },
  "p-fcp-4": { rating: 7.0 },
  "p-fcp-5": { yellowCards: 1, rating: 6.5, coachFeedback: "Competitivo, mas precisa controlar o timing dos desarmes." },
  "p-fcp-6": { rating: 7.6, coachFeedback: "Recuperou bolas no meio-campo com intensidade constante." },
  "p-fcp-7": { goals: 1, rating: 8.0, coachFeedback: "Atacou bem o corredor e finalizou com frieza." },
  "p-fcp-8": { rating: 6.8 },
  "p-fcp-9": { name: "Iago Dias", goals: 1, assists: 1, rating: 9.3, isMvp: true, coachFeedback: "Decisivo em todos os momentos-chave. Referencia ofensiva da partida." },
  "p-fcp-10": { rating: 7.4, coachFeedback: "Boa referencia na area e movimentacao inteligente." },
  "p-fcp-11": { rating: 6.2 },
};

const BENFICA_STATS: Record<string, PlayerStatSeed> = {
  "p-slb-1": { rating: 6.9 },
  "p-slb-2": { yellowCards: 1, rating: 5.8, coachFeedback: "Dificuldade em conter as infiltracoes pelo corredor central." },
  "p-slb-3": { rating: 6.4 },
  "p-slb-4": { rating: 6.0 },
  "p-slb-5": { rating: 5.5, redCards: 1, coachFeedback: "Entrada tardia custou cartao vermelho e desequilibrou a defesa." },
  "p-slb-6": { rating: 6.7, coachFeedback: "Trabalho defensivo consistente, mas pouca criacao na saida." },
  "p-slb-7": { rating: 7.1, coachFeedback: "Melhor fase ofensiva da equipe no segundo tempo." },
  "p-slb-8": { rating: 6.3 },
  "p-slb-9": { rating: 5.9 },
  "p-slb-10": { rating: 6.1 },
  "p-slb-11": { rating: 4.5, coachFeedback: "Pouco envolvimento no jogo coletivo e perda de bolas perigosas." },
};

function mapRosterToPerformance(
  roster: ReturnType<typeof getTeamRoster>,
  teamId: string,
  statSeeds: Record<string, PlayerStatSeed>,
): MatchDetailsPlayerPerformance[] {
  return roster.map((player) => {
    const seed = statSeeds[player.id] ?? { rating: 6.5 };
    return {
      id: player.id,
      name: seed.name ?? player.name,
      teamId,
      position: player.position,
      number: player.number,
      played: true,
      goals: seed.goals ?? 0,
      assists: seed.assists ?? 0,
      yellowCards: seed.yellowCards ?? 0,
      redCards: seed.redCards ?? 0,
      rating: seed.rating,
      isMvp: seed.isMvp ?? false,
      coachFeedback: seed.coachFeedback,
    };
  });
}

function createPortoBenficaMatch(overrides: Partial<MatchDetails> & { id: string }): MatchDetails {
  const teamAPlayers = mapRosterToPerformance(getTeamRoster("FC Porto"), TEAM_A_ID, PORTO_STATS);
  const teamBPlayers = mapRosterToPerformance(getTeamRoster("SL Benfica"), TEAM_B_ID, BENFICA_STATS);
  const mvpPlayer = teamAPlayers.find((player) => player.isMvp) ?? teamAPlayers[0];

  return {
    id: overrides.id,
    tournamentId: "tournament-demo",
    tournamentName: "Campeonato de Teste",
    date: "2026-06-24",
    location: "Estadio do Dragao",
    status: "FINISHED",
    teamA: { id: TEAM_A_ID, name: "FC Porto", short: toOpponentShort("FC Porto") },
    teamB: { id: TEAM_B_ID, name: "SL Benfica", short: toOpponentShort("SL Benfica") },
    scoreA: 3,
    scoreB: 0,
    mvp: {
      playerId: mvpPlayer.id,
      name: "Iago Dias",
      teamName: "FC Porto",
      rating: 9.3,
    },
    teamAPlayers,
    teamBPlayers,
    ...overrides,
  };
}

const DEMO_MATCH = createPortoBenficaMatch({ id: "demo-match" });

const MOCK_MATCHES: Record<string, MatchDetails> = {
  "demo-match": DEMO_MATCH,
  "om-1": createPortoBenficaMatch({ id: "om-1" }),
  "om-2": createPortoBenficaMatch({
    id: "om-2",
    status: "AWAITING_EVALUATIONS",
    scoreA: 2,
    scoreB: 2,
    date: "2026-06-10",
    location: "Ginasio Municipal",
    tournamentName: "Liga Futsal Regional",
  }),
  "om-3": createPortoBenficaMatch({
    id: "om-3",
    status: "CREATED",
    scoreA: 0,
    scoreB: 0,
    date: "2026-07-01",
    location: "Pavilhao Desportivo",
    tournamentName: "Copa de Verao",
  }),
};

export function getMockMatchDetails(matchId: string): MatchDetails {
  const stored = MOCK_MATCHES[matchId];
  if (stored) {
    return { ...stored, id: matchId };
  }

  return { ...DEMO_MATCH, id: matchId };
}

