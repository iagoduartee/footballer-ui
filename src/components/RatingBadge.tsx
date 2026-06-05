import { cn, getRatingToneClasses } from "@/shared/utils";

export function RatingBadge({ rating, className }: { rating: number; className?: string }) {
  const tone = getRatingToneClasses(rating);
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
    W: "bg-success text-background",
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
