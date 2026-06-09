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

type TournamentAwardBadgeProps = {
  readonly icon: LucideIcon;
  readonly label: string;
  readonly tone: AchievementHighlightBadgeTone;
  readonly detail?: string | null;
  readonly variant?: "default" | "compact";
  readonly className?: string;
};

export function TournamentAwardBadge({
  icon: Icon,
  label,
  tone,
  detail,
  variant = "default",
  className,
}: TournamentAwardBadgeProps) {
  const toneStyles = TONE_STYLES[tone];
  const isCompact = variant === "compact";

  return (
    <div
      className={cn(
        "group relative inline-flex min-w-0 items-center overflow-hidden rounded-xl border transition-transform hover:-translate-y-0.5",
        isCompact ? "gap-2 px-2.5 py-2" : "gap-3 px-3.5 py-3",
        toneStyles.ring,
        toneStyles.bg,
        toneStyles.glow,
        className,
      )}
    >
      <div
        className={cn(
          "flex shrink-0 items-center justify-center rounded-lg border bg-background/50 backdrop-blur",
          toneStyles.ring,
          toneStyles.text,
          isCompact ? "h-8 w-8" : "h-10 w-10",
        )}
      >
        <Icon className={cn(isCompact ? "h-3.5 w-3.5" : "h-4 w-4")} aria-hidden />
      </div>
      <div className="min-w-0">
        <p
          className={cn(
            "font-display font-bold uppercase leading-tight tracking-wide",
            toneStyles.text,
            isCompact ? "text-[10px]" : "text-xs",
          )}
        >
          {label}
        </p>
        {detail ? (
          <p className="mt-0.5 text-[11px] font-medium tabular-nums text-foreground/80">{detail}</p>
        ) : null}
      </div>
    </div>
  );
}
