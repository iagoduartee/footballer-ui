import type { MatchDetailsStatus } from "@/modules/match/types/match-details.types";
import { getMatchStatusLabel } from "@/modules/match/utils/match-details-view.utils";
import { cn } from "@/shared/utils";

const STATUS_STYLES: Record<MatchDetailsStatus, string> = {
  FINISHED: "text-success",
  CREATED: "text-muted-foreground",
  AWAITING_EVALUATIONS: "text-warning",
};

type MatchDetailsStatusBadgeProps = {
  status: MatchDetailsStatus;
  className?: string;
};

export function MatchDetailsStatusBadge({ status, className }: MatchDetailsStatusBadgeProps) {
  const isAwaiting = status === "AWAITING_EVALUATIONS";

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 text-[10px] font-medium uppercase tracking-wider",
        STATUS_STYLES[status],
        className,
      )}
    >
      {isAwaiting ? (
        <span className="relative flex h-1 w-1">
          <span className="relative inline-flex h-1 w-1 rounded-full bg-warning" />
        </span>
      ) : null}
      {getMatchStatusLabel(status)}
    </span>
  );
}
