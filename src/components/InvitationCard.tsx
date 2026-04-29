import { Check, X, Calendar, User, Eye } from "lucide-react";
import type { Invitation } from "@/lib/mock-data";
import { Button } from "@/components/ui/button";
import { TeamCrest } from "./TeamCrest";
import { InvitationBadge } from "./PositionBadge";
import { formatMatchDate } from "@/lib/format";

export function InvitationCard({
  invitation,
  onAccept,
  onReject,
  onViewTeam,
}: {
  invitation: Invitation;
  onAccept?: (id: string) => void;
  onReject?: (id: string) => void;
  onViewTeam?: (id: string) => void;
}) {
  const isPending = invitation.status === "Pending";

  return (
    <div className="group rounded-xl border border-border bg-card p-4 shadow-sm transition-all hover:border-primary/40 hover:shadow-md">
      <div className="flex items-start gap-4">
        <TeamCrest short={invitation.teamShort} size="md" />

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div className="min-w-0">
              <h3 className="truncate font-display text-lg font-semibold leading-tight">
                {invitation.teamName}
              </h3>
              <p className="text-xs uppercase tracking-wider text-muted-foreground">
                {invitation.league}
              </p>
            </div>
            <InvitationBadge status={invitation.status} />
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <User className="h-3.5 w-3.5" />
              {invitation.coach}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5" />
              {formatMatchDate(invitation.date)}
            </span>
          </div>

          {invitation.message && (
            <p className="mt-3 line-clamp-2 rounded-md border border-border/60 bg-background/40 p-2.5 text-sm text-foreground/80">
              "{invitation.message}"
            </p>
          )}

          <div className="mt-4 flex flex-wrap items-center gap-2">
            {isPending && (
              <>
                <Button
                  size="sm"
                  onClick={() => onAccept?.(invitation.id)}
                  className="bg-primary text-primary-foreground hover:bg-primary/90"
                >
                  <Check className="mr-1 h-4 w-4" />
                  Accept
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => onReject?.(invitation.id)}
                  className="border-destructive/40 text-destructive hover:bg-destructive/10 hover:text-destructive"
                >
                  <X className="mr-1 h-4 w-4" />
                  Reject
                </Button>
              </>
            )}
            <Button
              size="sm"
              variant="ghost"
              onClick={() => onViewTeam?.(invitation.id)}
              className="text-muted-foreground hover:text-foreground"
            >
              <Eye className="mr-1 h-4 w-4" />
              View team
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
