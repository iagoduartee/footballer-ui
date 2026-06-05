import { Star } from "lucide-react";
import { cn } from "@/shared/utils";

const STAR_VALUES = [1, 2, 3, 4, 5] as const;

type StarRatingDisplayProps = {
  value: number;
  size?: "sm" | "md";
  ariaLabel?: string;
  className?: string;
};

const sizeClasses = {
  sm: "h-4 w-4",
  md: "h-5 w-5",
};

function clampStarValue(value: number): number {
  if (!Number.isFinite(value)) {
    return 0;
  }

  return Math.min(5, Math.max(0, value));
}

export function StarRatingDisplay({
  value,
  size = "md",
  ariaLabel,
  className,
}: StarRatingDisplayProps) {
  const normalizedValue = clampStarValue(value);
  const starSize = sizeClasses[size];
  const label =
    ariaLabel ??
    `Nota de ${normalizedValue.toFixed(1)} em 5 estrelas`;

  return (
    <div
      role="img"
      aria-label={label}
      className={cn("inline-flex items-center gap-0.5", className)}
    >
      {STAR_VALUES.map((starIndex) => {
        const fillRatio = Math.min(1, Math.max(0, normalizedValue - (starIndex - 1)));

        return (
          <span key={starIndex} className="relative inline-flex shrink-0">
            <Star className={cn(starSize, "text-muted-foreground/40")} aria-hidden />
            {fillRatio > 0 ? (
              <span
                className="absolute inset-0 overflow-hidden"
                style={{ width: `${fillRatio * 100}%` }}
                aria-hidden
              >
                <Star className={cn(starSize, "fill-primary text-primary")} />
              </span>
            ) : null}
          </span>
        );
      })}
    </div>
  );
}
