import { Award, Target } from "lucide-react";
import { cn } from "@/shared/utils";
import type { OrganizerMatchEventType } from "@/modules/organizer/types/organizer.types";

type MatchEventTypeIconProps = {
  readonly type: OrganizerMatchEventType | "ASSIST";
  readonly size?: "sm" | "md";
  readonly className?: string;
};

export function MatchEventTypeIcon({
  type,
  size = "sm",
  className,
}: MatchEventTypeIconProps) {
  const lucideSize = size === "sm" ? "h-3.5 w-3.5" : "h-5 w-5";
  const cardSize = size === "sm" ? "h-4 w-3" : "h-5 w-3.5";

  if (type === "GOAL") {
    return (
      <Target
        className={cn(lucideSize, "shrink-0 text-primary", className)}
        aria-hidden
      />
    );
  }

  if (type === "ASSIST") {
    return (
      <Award
        className={cn(lucideSize, "shrink-0 text-muted-foreground", className)}
        aria-hidden
      />
    );
  }

  if (type === "YELLOW_CARD") {
    return (
      <span
        className={cn(
          "inline-block shrink-0 rounded-[2px] border border-warning/70 bg-warning",
          cardSize,
          className,
        )}
        aria-hidden
      />
    );
  }

  return (
    <span
      className={cn(
        "inline-block shrink-0 rounded-[2px] border border-destructive/70 bg-destructive",
        cardSize,
        className,
      )}
      aria-hidden
    />
  );
}
