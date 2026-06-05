import type { LucideIcon } from "lucide-react";
import type { AchievementHighlightBadgeTone } from "@/shared/types/player-achievement.types";
import { cn } from "@/shared/utils";

const TONE_STYLES: Record<
  AchievementHighlightBadgeTone,
  { ring: string; bg: string; text: string; glow: string }
> = {
  gold: {
    ring: "border-warning/40",
    bg: "bg-gradient-to-br from-warning/20 via-warning/10 to-transparent",
    text: "text-warning",
    glow: "shadow-[0_0_24px_-8px_color-mix(in_oklab,var(--warning)_55%,transparent)]",
  },
  primary: {
    ring: "border-primary/40",
    bg: "bg-gradient-to-br from-primary/20 via-primary/10 to-transparent",
    text: "text-primary",
    glow: "shadow-[0_0_24px_-8px_color-mix(in_oklab,var(--primary)_55%,transparent)]",
  },
  info: {
    ring: "border-info/40",
    bg: "bg-gradient-to-br from-info/20 via-info/10 to-transparent",
    text: "text-info",
    glow: "shadow-[0_0_24px_-8px_color-mix(in_oklab,var(--info)_55%,transparent)]",
  },
  success: {
    ring: "border-success/40",
    bg: "bg-gradient-to-br from-success/20 via-success/10 to-transparent",
    text: "text-success",
    glow: "shadow-[0_0_24px_-8px_color-mix(in_oklab,var(--success)_55%,transparent)]",
  },
  destructive: {
    ring: "border-destructive/40",
    bg: "bg-gradient-to-br from-destructive/25 via-destructive/10 to-transparent",
    text: "text-destructive",
    glow: "shadow-[0_0_24px_-8px_color-mix(in_oklab,var(--destructive)_55%,transparent)]",
  },
};

type PlayerAchievementBadgeProps = {
  readonly id: string;
  readonly icon: LucideIcon;
  readonly label: string;
  readonly tone: AchievementHighlightBadgeTone;
  readonly variant?: "default" | "compact";
  readonly className?: string;
};

export function PlayerAchievementBadge({
  id: _id,
  icon: Icon,
  label,
  tone,
  variant = "default",
  className,
}: PlayerAchievementBadgeProps) {
  const toneStyles = TONE_STYLES[tone];
  const isCompact = variant === "compact";

  return (
    <div
      className={cn(
        "group relative inline-flex items-center overflow-hidden rounded-lg border transition-colors",
        isCompact
          ? "gap-1.5 px-2 py-1 hover:bg-accent/30"
          : "gap-2.5 rounded-xl px-3 py-2.5 transition-transform hover:-translate-y-0.5",
        toneStyles.ring,
        isCompact ? "bg-background/60" : toneStyles.bg,
        !isCompact && toneStyles.glow,
        className,
      )}
    >
      <div
        className={cn(
          "flex shrink-0 items-center justify-center rounded-md border bg-background/40",
          toneStyles.ring,
          toneStyles.text,
          isCompact ? "h-5 w-5" : "h-8 w-8 rounded-lg",
        )}
      >
        <Icon className={cn(isCompact ? "h-3 w-3" : "h-4 w-4")} aria-hidden />
      </div>
      <span
        className={cn(
          "font-semibold leading-tight",
          toneStyles.text,
          isCompact ? "text-[11px] text-foreground" : "text-xs font-bold uppercase tracking-wide",
        )}
      >
        {label}
      </span>
    </div>
  );
}
