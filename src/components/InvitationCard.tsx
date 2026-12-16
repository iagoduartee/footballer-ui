import { Check, X, Calendar, User, Eye, Loader2 } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/shared/components/ui/button";
import { entityPaths } from "@/shared/navigation/entity-paths";
import { TeamCrest } from "./TeamCrest";
import { InvitationBadge } from "./PositionBadge";
import { cn, formatMatchDate } from "@/shared/utils";
import type { Invite } from "@/modules/invitation/services/invitations.service";

export function InvitationCard({
  invitation,
  onAccept,
  onReject,
  actionsBusy = false,
}: {
  invitation: Invite;
  onAccept?: (id: string) => void;
  onReject?: (id: string) => void;
  /** Desabilita Aceitar/Recusar durante mutação neste convite */
  actionsBusy?: boolean;
}) {
  const isPending = invitation.status === "PENDING";
  const canRespond = Boolean(onAccept && onReject);
  const messagePreview = invitation.message?.trim() ?? "";
  const teamShort = invitation.team.name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase() ?? "")
    .join("");

  return (
    <div className="group rounded-xl border border-border bg-card p-4 shadow-sm transition-all hover:border-primary/40 hover:shadow-md">
      <div className="flex items-start gap-4">
        <TeamCrest short={teamShort || "TM"} size="md" branding={invitation.team} />

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div className="min-w-0">
              <h3 className="truncate font-display text-lg font-semibold leading-tight">
                {invitation.team.name}
              </h3>
            </div>
            <InvitationBadge status={invitation.status} />
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <User className="h-3.5 w-3.5" />
              {invitation.team.coach.name}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5" />
              {formatMatchDate(invitation.createdAt)}
            </span>
          </div>

          {messagePreview ? (
            <div
              className={cn(
                "mt-3 max-h-32 min-h-0 overflow-y-auto overscroll-y-contain rounded-md border border-border/60 bg-background/40 p-2.5 text-sm text-foreground/80",
                "scroll-smooth [scrollbar-width:thin] [scrollbar-color:var(--border)_transparent]",
                "[&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-track]:bg-transparent",
                "[&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-border/90",
                "hover:[&::-webkit-scrollbar-thumb]:bg-muted-foreground/45",
              )}
              tabIndex={0}
              role="region"
              aria-label="Mensagem do convite"
            >
              <p className="m-0 whitespace-pre-wrap break-words leading-relaxed">
                {messagePreview}
              </p>
            </div>
          ) : null}

          <div className="mt-4 flex flex-wrap items-center gap-2">
            {isPending && canRespond && (
              <>
                <Button
                  size="sm"
                  disabled={actionsBusy}
                  onClick={() => onAccept?.(invitation.id)}
                  className="bg-primary text-primary-foreground hover:bg-primary/90"
                >
                  {actionsBusy ? (
                    <Loader2 className="mr-1 h-4 w-4 animate-spin" aria-hidden />
                  ) : (
                    <Check className="mr-1 h-4 w-4" />
                  )}
                  Aceitar
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  disabled={actionsBusy}
                  onClick={() => onReject?.(invitation.id)}
                  className="border-destructive/40 text-destructive hover:bg-destructive/10 hover:text-destructive"
                >
                  {actionsBusy ? (
                    <Loader2 className="mr-1 h-4 w-4 animate-spin" aria-hidden />
                  ) : (
                    <X className="mr-1 h-4 w-4" />
                  )}
                  Recusar
                </Button>
              </>
            )}
            <Button
              size="sm"
              variant="ghost"
              asChild
              className="text-muted-foreground hover:text-foreground"
            >
              <Link to={entityPaths.team(invitation.team.id)}>
                <Eye className="mr-1 h-4 w-4" />
                Ver time
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
