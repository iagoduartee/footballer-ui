import type { Position } from "@/shared/types";
import type { OrganizerRosterPlayer } from "@/modules/organizer/types/organizer.types";

const TEAM_ROSTERS: Record<string, OrganizerRosterPlayer[]> = {
  "FC Porto": [
    { id: "p-fcp-1", name: "Diogo Costa", position: "Goleiro", number: 1 },
    { id: "p-fcp-2", name: "Pepe Ferreira", position: "Fixo", number: 3 },
    { id: "p-fcp-3", name: "Joao Mario", position: "Ala Direita", number: 21 },
    { id: "p-fcp-4", name: "Wendell Silva", position: "Ala Esquerda", number: 18 },
    { id: "p-fcp-5", name: "Ivan Marcano", position: "Fixo", number: 24 },
    { id: "p-fcp-6", name: "Alan Varela", position: "Fixo", number: 5 },
    { id: "p-fcp-7", name: "Stephen Eustaquio", position: "Ala Esquerda", number: 16 },
    { id: "p-fcp-8", name: "Joao Moutinho", position: "Ala Direita", number: 8 },
    { id: "p-fcp-9", name: "Galeno Costa", position: "Pivo", number: 7 },
    { id: "p-fcp-10", name: "Mehdi Taremi", position: "Pivo", number: 9 },
    { id: "p-fcp-11", name: "Pepe Aquino", position: "Ala Direita", number: 11 },
  ],
  "SL Benfica": [
    { id: "p-slb-1", name: "Anatoliy Trubin", position: "Goleiro", number: 1 },
    { id: "p-slb-2", name: "Antonio Silva", position: "Fixo", number: 4 },
    { id: "p-slb-3", name: "Nicolas Otamendi", position: "Fixo", number: 30 },
    { id: "p-slb-4", name: "Alvaro Carreras", position: "Ala Esquerda", number: 3 },
    { id: "p-slb-5", name: "Alexander Bah", position: "Ala Direita", number: 19 },
    { id: "p-slb-6", name: "Florentino Luis", position: "Fixo", number: 61 },
    { id: "p-slb-7", name: "Orkun Kokcu", position: "Ala Esquerda", number: 10 },
    { id: "p-slb-8", name: "Joao Neves", position: "Ala Direita", number: 87 },
    { id: "p-slb-9", name: "Angel Di Maria", position: "Ala Direita", number: 11 },
    { id: "p-slb-10", name: "Rafa Silva", position: "Ala Esquerda", number: 27 },
    { id: "p-slb-11", name: "Arthur Cabral", position: "Pivo", number: 9 },
  ],
  "Sporting CP": [
    { id: "p-scp-1", name: "Franco Israel", position: "Goleiro", number: 1 },
    { id: "p-scp-2", name: "Goncalo Inacio", position: "Fixo", number: 25 },
    { id: "p-scp-3", name: "Ousmane Diomande", position: "Fixo", number: 4 },
    { id: "p-scp-4", name: "Matheus Reis", position: "Ala Esquerda", number: 23 },
    { id: "p-scp-5", name: "Ricardo Esgaio", position: "Ala Direita", number: 47 },
    { id: "p-scp-6", name: "Morten Hjulmand", position: "Fixo", number: 42 },
    { id: "p-scp-7", name: "Hidemasa Morita", position: "Ala Esquerda", number: 5 },
    { id: "p-scp-8", name: "Pedro Goncalves", position: "Ala Direita", number: 8 },
    { id: "p-scp-9", name: "Francisco Trincao", position: "Ala Direita", number: 17 },
    { id: "p-scp-10", name: "Viktor Gyokeres", position: "Pivo", number: 9 },
    { id: "p-scp-11", name: "Marcus Edwards", position: "Pivo", number: 7 },
  ],
};

const FALLBACK_NAMES = [
  "Tiago Almeida",
  "Rui Fonseca",
  "Bruno Tavares",
  "Carlos Henrique",
  "Rafael Borges",
  "Daniel Pereira",
  "Marco Oliveira",
  "Hugo Santos",
  "Nuno Vieira",
  "Filipe Moreira",
  "Eduardo Lima",
];

const FALLBACK_POSITIONS: Position[] = [
  "Goleiro",
  "Fixo",
  "Fixo",
  "Ala Esquerda",
  "Ala Direita",
  "Fixo",
  "Ala Esquerda",
  "Ala Direita",
  "Pivo",
  "Pivo",
  "Ala Direita",
];

function hashSeed(value: string): number {
  let hash = 0;
  for (let index = 0; index < value.length; index += 1) {
    hash = (hash * 31 + value.charCodeAt(index)) | 0;
  }
  return Math.abs(hash);
}

export function getTeamRoster(teamName: string): OrganizerRosterPlayer[] {
  const preset = TEAM_ROSTERS[teamName];
  if (preset) return preset;

  const seed = hashSeed(teamName);
  const prefix = teamName.toLowerCase().replace(/[^a-z]/g, "").slice(0, 4) || "time";
  return Array.from({ length: 11 }, (_, index) => ({
    id: `p-${prefix}-${index + 1}`,
    name: FALLBACK_NAMES[(seed + index * 7) % FALLBACK_NAMES.length],
    position: FALLBACK_POSITIONS[index],
    number: ((seed + index * 13) % 30) + 1,
  }));
}
