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
    { id: "1", name: "Diogo Costa", position: "GK", number: 1, status: "Active", nationality: "PT" },
    { id: "2", name: "Pepe Ferreira", position: "DEF", number: 3, status: "Active", nationality: "PT" },
    { id: "3", name: "João Mário", position: "DEF", number: 21, status: "Injured", nationality: "PT" },
    { id: "4", name: "Alan Varela", position: "MID", number: 5, status: "Active", nationality: "AR" },
    { id: "5", name: "John Silva", position: "MID", number: 8, status: "Active", nationality: "BR" },
    { id: "6", name: "Stephen Eustáquio", position: "MID", number: 16, status: "Reserve", nationality: "CA" },
    { id: "7", name: "Galeno Costa", position: "FWD", number: 7, status: "Active", nationality: "BR" },
    { id: "8", name: "Mehdi Taremi", position: "FWD", number: 9, status: "Suspended", nationality: "IR" },
    { id: "9", name: "Pepê Aquino", position: "FWD", number: 11, status: "Active", nationality: "BR" },
  ],
};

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
