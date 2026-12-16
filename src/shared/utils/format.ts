// Deterministic date formatting (UTC) to avoid SSR/CSR hydration mismatches.
const MONTHS = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];

const PLAYER_FOOT_LABELS: Record<string, string> = {
  RIGHT: "Direito",
  R: "Direito",
  DIREITO: "Direito",
  DIREITA: "Direito",
  LEFT: "Esquerdo",
  L: "Esquerdo",
  ESQUERDO: "Esquerdo",
  ESQUERDA: "Esquerdo",
  BOTH: "Ambos",
  AMBOS: "Ambos",
  AMBAS: "Ambos",
};

export function formatPlayerFootLabel(value: string | null | undefined): string {
  const trimmed = value?.trim() ?? "";
  if (!trimmed) return "—";
  return PLAYER_FOOT_LABELS[trimmed.toUpperCase()] ?? trimmed;
}

export function formatMatchDate(iso: string): string {
  const d = new Date(iso);
  const day = d.getUTCDate().toString().padStart(2, "0");
  const month = MONTHS[d.getUTCMonth()];
  const year = d.getUTCFullYear();
  return `${day} ${month} ${year}`;
}
