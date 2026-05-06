import { cn } from "@/shared/utils";

export function TeamCrest({
  short,
  size = "md",
  className,
}: {
  short: string;
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
}) {
  const sizes = {
    sm: "h-9 w-9 text-xs",
    md: "h-12 w-12 text-sm",
    lg: "h-16 w-16 text-base",
    xl: "h-24 w-24 text-xl",
  };

  return (
    <div
      className={cn(
        "relative flex shrink-0 items-center justify-center rounded-md border border-border bg-gradient-to-br from-pitch to-background font-display font-bold tracking-wider text-pitch-foreground shadow-inner",
        sizes[size],
        className,
      )}
    >
      <span className="absolute inset-1 rounded-sm border border-white/10" />
      <span className="relative">{short}</span>
    </div>
  );
}
