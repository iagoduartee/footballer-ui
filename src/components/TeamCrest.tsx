import { cn } from "@/shared/utils";
import { getTeamBranding, teamBadgeStyle, type TeamBrandingColors } from "@/modules/team/lib/team-branding";

export function TeamCrest({
  short,
  size = "md",
  className,
  branding,
}: {
  short: string;
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
  branding?: TeamBrandingColors | null;
}) {
  const sizes = {
    sm: "h-9 w-9 text-xs",
    md: "h-12 w-12 text-sm",
    lg: "h-16 w-16 text-base",
    xl: "h-24 w-24 text-xl",
  };

  const resolved = getTeamBranding(branding);

  return (
    <div
      className={cn(
        "relative flex shrink-0 items-center justify-center rounded-md font-display font-bold tracking-wider shadow-inner",
        sizes[size],
        className,
      )}
      style={teamBadgeStyle(resolved)}
    >
      <span
        className="absolute inset-1 rounded-sm border border-white/10"
        style={{ borderColor: `${resolved.accent}22` }}
      />
      <span className="relative">{short}</span>
    </div>
  );
}
