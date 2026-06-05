import { Star } from "lucide-react";
import { cn } from "@/shared/utils";

const STAR_VALUES = [1, 2, 3, 4, 5] as const;

type StarRatingInputProps = {
  value: number;
  onChange: (value: number) => void;
  disabled?: boolean;
  size?: "sm" | "md";
  label?: string;
  ariaLabel?: string;
  className?: string;
};

const sizeClasses = {
  sm: "h-4 w-4",
  md: "h-5 w-5",
};

export function StarRatingInput({
  value,
  onChange,
  disabled = false,
  size = "md",
  label,
  ariaLabel,
  className,
}: StarRatingInputProps) {
  const groupLabel = ariaLabel ?? label ?? "Nota de 0 a 5 estrelas";
  const starSize = sizeClasses[size];

  const handleSelect = (rating: number) => {
    if (disabled) return;
    onChange(value === rating ? 0 : rating);
  };

  return (
    <div className={cn("inline-flex flex-col gap-1", className)}>
      {label ? (
        <span className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
          {label}
        </span>
      ) : null}
      <div
        role="radiogroup"
        aria-label={groupLabel}
        className="inline-flex items-center gap-0.5"
      >
        {STAR_VALUES.map((rating) => {
          const filled = value >= rating;
          return (
            <button
              key={rating}
              type="button"
              role="radio"
              aria-checked={value === rating}
              aria-label={`${rating} ${rating === 1 ? "estrela" : "estrelas"}`}
              disabled={disabled}
              onClick={() => handleSelect(rating)}
              className={cn(
                "rounded-sm p-0.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1",
                disabled ? "cursor-not-allowed opacity-50" : "cursor-pointer hover:scale-110",
              )}
            >
              <Star
                className={cn(
                  starSize,
                  filled ? "fill-primary text-primary" : "text-muted-foreground/40",
                )}
                aria-hidden
              />
            </button>
          );
        })}
      </div>
    </div>
  );
}
