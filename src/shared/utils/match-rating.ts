export function parseSystemRating(value: string | number | null | undefined): number {
  if (value == null) {
    return 0;
  }
  if (typeof value === "number") {
    return Number.isFinite(value) ? value : 0;
  }
  const trimmed = value.trim();
  if (trimmed === "") {
    return 0;
  }
  const parsed = Number.parseFloat(trimmed);
  return Number.isNaN(parsed) ? 0 : parsed;
}

export function getRatingToneClasses(rating: number): string {
  if (rating >= 7.5) {
    return "bg-success/15 text-success border-success/30";
  }
  if (rating >= 6.0) {
    return "bg-warning/15 text-warning border-warning/30";
  }
  return "bg-destructive/15 text-destructive border-destructive/30";
}

export function toOpponentShort(name: string): string {
  const words = name.trim().split(/\s+/).filter(Boolean);
  if (words.length >= 2) {
    return words
      .slice(0, 2)
      .map((word) => word[0]?.toUpperCase() ?? "")
      .join("");
  }
  return name.trim().slice(0, 3).toUpperCase() || "—";
}
