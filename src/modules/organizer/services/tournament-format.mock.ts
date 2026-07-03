export type TournamentFormat = "League" | "Knockout";

const STORAGE_KEY = "footballer.tournamentFormat.mock";

function readMap(): Record<string, TournamentFormat> {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    return JSON.parse(raw) as Record<string, TournamentFormat>;
  } catch {
    return {};
  }
}

function writeMap(map: Record<string, TournamentFormat>): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(map));
  } catch {
    /* ignore */
  }
}

/** Mock local — formato não é persistido no backend ainda. */
export function saveMockTournamentFormat(tournamentId: string, format: TournamentFormat): void {
  const map = readMap();
  map[tournamentId] = format;
  writeMap(map);
}

export function getMockTournamentFormat(tournamentId: string): TournamentFormat | null {
  return readMap()[tournamentId] ?? null;
}

export function formatTournamentFormatLabel(format: TournamentFormat): string {
  return format === "League" ? "Pontos corridos" : "Mata-mata";
}
