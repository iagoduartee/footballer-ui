import { cn } from "@/shared/utils";

type EntityInitialsProps = {
  readonly name: string;
  readonly className?: string;
  readonly variant?: "circle" | "square";
  readonly size?: "sm" | "md" | "lg";
  readonly tone?: "default" | "gradient";
};

export function toInitials(name: string): string {
  return name
    .split(" ")
    .map((part) => part[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

const sizeStyles = {
  sm: { box: "h-7 w-7 text-[10px]", circle: "rounded-full", square: "rounded-md" },
  md: { box: "h-8 w-8 text-[11px]", circle: "rounded-full", square: "rounded-md" },
  lg: {
    box: "h-10 w-10 text-xs font-bold",
    circle: "rounded-full",
    square: "rounded-md",
  },
} as const;

export function EntityInitials({
  name,
  className,
  variant = "circle",
  size = "md",
  tone = "default",
}: EntityInitialsProps) {
  const styles = sizeStyles[size];
  const shape = variant === "circle" ? styles.circle : styles.square;

  return (
    <div
      className={cn(
        "flex shrink-0 items-center justify-center font-display font-semibold text-foreground",
        styles.box,
        shape,
        tone === "gradient"
          ? "bg-gradient-to-br from-primary/30 to-primary/5 ring-1 ring-primary/30"
          : "bg-muted",
        className,
      )}
      aria-hidden
    >
      {toInitials(name)}
    </div>
  );
}
