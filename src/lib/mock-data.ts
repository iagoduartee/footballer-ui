export type Position = "GK" | "DEF" | "MID" | "FWD";
export type MemberStatus = "Active" | "Injured" | "Suspended" | "Reserve";
export type InvitationStatus = "Pending" | "Accepted" | "Rejected";

export type TeamMember = {
  id: string;
  name: string;
  position: Position;
  number: number;
  status: MemberStatus;
  nationality: string;
  rating: number;
  minutes: number;
};

export type MatchResult = "W" | "D" | "L";

export type Match = {
  id: string;
  opponent: string;
  opponentShort: string;
  competition: string;
  homeAway: "H" | "A";
  scoreFor: number;
  scoreAgainst: number;
  result: MatchResult;
  rating: number;
  position: Position;
  minutes: number;
  goals: number;
  assists: number;
  date: string;
};

export type Team = {
  id: string;
  name: string;
  shortName: string;
  coach: string;
  league: string;
  founded: number;
  role: string; // current user's role in this team
  members: TeamMember[];
};

export type Invitation = {
  id: string;
  teamName: string;
  teamShort: string;
  coach: string;
  league: string;
  date: string;
  status: InvitationStatus;
  message?: string;
};

export const currentTeam: Team = {
  id: "fcp",
  name: "FC Porto",
  shortName: "FCP",
  coach: "André Vilas-Boas",
  league: "Liga Portugal",
  founded: 1893,
  role: "Midfielder · #8",
  members: [
    { id: "1", name: "Diogo Costa", position: "GK", number: 1, status: "Active", nationality: "PT", rating: 7.2, minutes: 2430 },
    { id: "2", name: "Pepe Ferreira", position: "DEF", number: 3, status: "Active", nationality: "PT", rating: 7.5, minutes: 2210 },
    { id: "3", name: "João Mário", position: "DEF", number: 21, status: "Injured", nationality: "PT", rating: 6.9, minutes: 1640 },
    { id: "4", name: "Alan Varela", position: "MID", number: 5, status: "Active", nationality: "AR", rating: 7.6, minutes: 2380 },
    { id: "5", name: "John Silva", position: "MID", number: 8, status: "Active", nationality: "BR", rating: 7.4, minutes: 2295 },
    { id: "6", name: "Stephen Eustáquio", position: "MID", number: 16, status: "Reserve", nationality: "CA", rating: 6.8, minutes: 980 },
    { id: "7", name: "Galeno Costa", position: "FWD", number: 7, status: "Active", nationality: "BR", rating: 7.8, minutes: 2510 },
    { id: "8", name: "Mehdi Taremi", position: "FWD", number: 9, status: "Suspended", nationality: "IR", rating: 7.3, minutes: 2050 },
    { id: "9", name: "Pepê Aquino", position: "FWD", number: 11, status: "Active", nationality: "BR", rating: 7.1, minutes: 1890 },
  ],
};

export const recentMatches: Match[] = [
  { id: "m1", opponent: "SL Benfica", opponentShort: "SLB", competition: "Liga Portugal", homeAway: "H", scoreFor: 2, scoreAgainst: 1, result: "W", rating: 8.1, position: "MID", minutes: 90, goals: 1, assists: 1, date: "2026-04-20" },
  { id: "m2", opponent: "Sporting CP", opponentShort: "SCP", competition: "Liga Portugal", homeAway: "A", scoreFor: 1, scoreAgainst: 1, result: "D", rating: 7.2, position: "MID", minutes: 88, goals: 0, assists: 0, date: "2026-04-13" },
  { id: "m3", opponent: "Braga", opponentShort: "SCB", competition: "Taça de Portugal", homeAway: "H", scoreFor: 3, scoreAgainst: 0, result: "W", rating: 7.9, position: "MID", minutes: 75, goals: 1, assists: 2, date: "2026-04-06" },
  { id: "m4", opponent: "Vitória SC", opponentShort: "VSC", competition: "Liga Portugal", homeAway: "A", scoreFor: 0, scoreAgainst: 2, result: "L", rating: 6.4, position: "MID", minutes: 90, goals: 0, assists: 0, date: "2026-03-30" },
  { id: "m5", opponent: "Boavista", opponentShort: "BOA", competition: "Liga Portugal", homeAway: "H", scoreFor: 4, scoreAgainst: 1, result: "W", rating: 7.6, position: "MID", minutes: 82, goals: 0, assists: 1, date: "2026-03-22" },
  { id: "m6", opponent: "Estoril", opponentShort: "EST", competition: "Liga Portugal", homeAway: "A", scoreFor: 2, scoreAgainst: 0, result: "W", rating: 7.5, position: "MID", minutes: 90, goals: 1, assists: 0, date: "2026-03-15" },
  { id: "m7", opponent: "Rio Ave", opponentShort: "RIO", competition: "Liga Portugal", homeAway: "H", scoreFor: 1, scoreAgainst: 1, result: "D", rating: 6.9, position: "MID", minutes: 90, goals: 0, assists: 0, date: "2026-03-08" },
  { id: "m8", opponent: "Famalicão", opponentShort: "FAM", competition: "Liga Portugal", homeAway: "A", scoreFor: 3, scoreAgainst: 2, result: "W", rating: 7.8, position: "MID", minutes: 90, goals: 1, assists: 1, date: "2026-03-01" },
];

export const invitations: Invitation[] = [
  {
    id: "inv-1",
    teamName: "Flamengo",
    teamShort: "FLA",
    coach: "Tite Bastos",
    league: "Brasileirão Série A",
    date: "2026-04-22",
    status: "Pending",
    message: "We'd like you to join our midfield rotation for the Libertadores campaign.",
  },
  {
    id: "inv-2",
    teamName: "SL Benfica",
    teamShort: "SLB",
    coach: "Bruno Lage",
    league: "Liga Portugal",
    date: "2026-04-19",
    status: "Pending",
    message: "Trial invitation — pre-season squad evaluation.",
  },
  {
    id: "inv-3",
    teamName: "Boca Juniors",
    teamShort: "BOC",
    coach: "Diego Martínez",
    league: "Liga Profesional",
    date: "2026-04-10",
    status: "Pending",
  },
  {
    id: "inv-4",
    teamName: "Sporting CP",
    teamShort: "SCP",
    coach: "Rúben Amorim",
    league: "Liga Portugal",
    date: "2026-03-28",
    status: "Accepted",
  },
  {
    id: "inv-5",
    teamName: "Vitória SC",
    teamShort: "VSC",
    coach: "Luís Freire",
    league: "Liga Portugal",
    date: "2026-03-15",
    status: "Rejected",
  },
  {
    id: "inv-6",
    teamName: "Palmeiras",
    teamShort: "PAL",
    coach: "Abel Ferreira",
    league: "Brasileirão Série A",
    date: "2026-02-28",
    status: "Rejected",
  },
];

export const currentPlayer = {
  name: "John Silva",
  handle: "@johnsilva8",
  position: "Central Midfielder",
  age: 24,
  nationality: "Brazil",
  team: "FC Porto",
};
