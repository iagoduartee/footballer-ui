import { cn } from "@/lib/utils";

export function RatingBadge({ rating, className }: { rating: number; className?: string }) {
  const tone =
    rating >= 7.5
      ? "bg-success/15 text-success border-success/30"
      : rating >= 6.8
        ? "bg-primary/15 text-primary border-primary/30"
        : "bg-destructive/15 text-destructive border-destructive/30";
  return (
    <span
      className={cn(
        "inline-flex h-6 min-w-10 items-center justify-center rounded-md border px-1.5 font-mono text-xs font-bold tabular-nums",
        tone,
        className,
      )}
    >
      {rating.toFixed(1)}
    </span>
  );
}

export function ResultPill({ result }: { result: "W" | "D" | "L" }) {
  const styles = {
    W: "bg-success text-success-foreground",
    D: "bg-muted text-foreground",
    L: "bg-destructive text-destructive-foreground",
  } as const;
  return (
    <span
      className={cn(
        "inline-flex h-6 w-6 items-center justify-center rounded-md font-mono text-xs font-bold",
        styles[result],
      )}
    >
      {result}
    </span>
  );
}
