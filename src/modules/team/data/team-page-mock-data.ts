import type { Match } from "@/shared/types";

export type MockUpcomingTeamMatch = {
  readonly id: string;
  readonly tournamentName: string;
  readonly teamA: string;
  readonly teamB: string;
  readonly date: string;
  readonly time: string;
  readonly venue: string;
};

/** Mock — substituir por partidas reais do time quando a API existir. */
export const MOCK_TEAM_UPCOMING_MATCHES: readonly MockUpcomingTeamMatch[] = [
  {
    id: "mock-upcoming-1",
    tournamentName: "Copa Charqueadas",
    teamA: "Meu Time",
    teamB: "União FC",
    date: "2026-07-12",
    time: "20:30",
    venue: "Ginásio Municipal - Charqueadas",
  },
  {
    id: "mock-upcoming-2",
    tournamentName: "Copa Charqueadas",
    teamA: "Atlético RS",
    teamB: "Meu Time",
    date: "2026-07-19",
    time: "19:00",
    venue: "Arena Sul - Porto Alegre",
  },
];

/** Mock — substituir por histórico real do time. */
export const MOCK_TEAM_RECENT_MATCHES: readonly Match[] = [
  {
    id: "mock-recent-1",
    date: "2026-06-28",
    opponent: "Grêmio Futsal",
    opponentShort: "GR",
    homeAway: "H",
    scoreFor: 4,
    scoreAgainst: 2,
    result: "W",
    goals: 1,
    assists: 1,
    rating: 8.4,
    competition: "Copa Charqueadas",
  },
  {
    id: "mock-recent-2",
    date: "2026-06-21",
    opponent: "Inter Sul",
    opponentShort: "IS",
    homeAway: "A",
    scoreFor: 3,
    scoreAgainst: 3,
    result: "D",
    goals: 0,
    assists: 2,
    rating: 7.6,
    competition: "Copa Charqueadas",
  },
  {
    id: "mock-recent-3",
    date: "2026-06-14",
    opponent: "Ypiranga",
    opponentShort: "YP",
    homeAway: "H",
    scoreFor: 2,
    scoreAgainst: 5,
    result: "L",
    goals: 0,
    assists: 0,
    rating: 6.2,
    competition: "Amistoso",
  },
];

export function resolveMockUpcomingMatches(teamName: string): MockUpcomingTeamMatch[] {
  return MOCK_TEAM_UPCOMING_MATCHES.map((match) => ({
    ...match,
    teamA: match.teamA === "Meu Time" ? teamName : match.teamA,
    teamB: match.teamB === "Meu Time" ? teamName : match.teamB,
  }));
}
