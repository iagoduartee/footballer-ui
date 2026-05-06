import type { Invitation } from "@/shared/types/invitation-legacy";
import type { Position } from "@/shared/types/position";

/** Fixtures só para a sidebar até integrar badge / footer com auth e API. */

export const invitations: Invitation[] = [
  {
    id: "inv-1",
    teamName: "Flamengo",
    teamShort: "FLA",
    coach: "Tite Bastos",
    league: "Brasileirão Série A",
    date: "2026-04-22",
    status: "Pending",
  },
  {
    id: "inv-2",
    teamName: "SL Benfica",
    teamShort: "SLB",
    coach: "Bruno Lage",
    league: "Liga Portugal",
    date: "2026-04-19",
    status: "Pending",
  },
  {
    id: "inv-3",
    teamName: "Sporting CP",
    teamShort: "SCP",
    coach: "Rúben Amorim",
    league: "Liga Portugal",
    date: "2026-03-28",
    status: "Accepted",
  },
];

export const currentPlayer: {
  name: string;
  position: Position;
} = {
  name: "John Silva",
  position: "Fixo",
};
