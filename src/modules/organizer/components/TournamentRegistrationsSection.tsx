import { Check, Inbox, MapPin, X } from "lucide-react";
import { RegistrationStatusBadge } from "@/modules/organizer/components/OrganizerStatusBadges";
import { Button } from "@/shared/components/ui/button";
import { formatMatchDate } from "@/shared/utils";
import type { TeamRegistration } from "@/modules/organizer/types/organizer.types";

type TournamentRegistrationsSectionProps = {
  readonly pending: readonly TeamRegistration[];
  readonly decided: readonly TeamRegistration[];
  readonly onApprove: (registration: TeamRegistration) => void;
  readonly onReject: (registration: TeamRegistration) => void;
  readonly processingRegistrationId?: string | null;
};

export function TournamentRegistrationsSection({
  pending,
  decided,
  onApprove,
  onReject,
  processingRegistrationId = null,
}: TournamentRegistrationsSectionProps) {
  const total = pending.length + decided.length;

  return (
    <section className="mt-6">
      <div className="mb-2 flex items-end justify-between">
        <div>
          <h2 className="font-display text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            Inscrições de equipes
          </h2>
          <p className="text-[11px] text-muted-foreground/80">
            Revise e aprove equipes que solicitaram participar deste torneio
          </p>
        </div>
        <span className="text-xs text-muted-foreground">
          {pending.length} pendentes · {total} no total
        </span>
      </div>

      {total === 0 ? (
        <div className="rounded-xl border border-dashed border-border bg-card/40 p-8 text-center">
          <Inbox className="mx-auto h-6 w-6 text-muted-foreground" aria-hidden />
          <p className="mt-2 text-xs text-muted-foreground">Nenhum pedido de inscrição ainda.</p>
        </div>
      ) : (
        <div className="overflow-hidden rounded-xl border border-border bg-card">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-muted/50 text-xs uppercase tracking-wider text-muted-foreground">
                <tr>
                  <th className="px-3 py-2.5 text-left font-medium">Equipe</th>
                  <th className="hidden px-3 py-2.5 text-left font-medium md:table-cell">Técnico</th>
                  <th className="hidden px-3 py-2.5 text-left font-medium lg:table-cell">Local</th>
                  <th className="px-3 py-2.5 text-left font-medium">Solicitado em</th>
                  <th className="px-3 py-2.5 text-left font-medium">Status</th>
                  <th className="px-3 py-2.5 text-right font-medium">Ações</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {[...pending, ...decided].map((registration) => (
                  <tr key={registration.id} className="transition-colors hover:bg-accent/40">
                    <td className="px-3 py-2.5 font-medium">{registration.teamName}</td>
                    <td className="hidden px-3 py-2.5 text-xs md:table-cell">{registration.coachName}</td>
                    <td className="hidden px-3 py-2.5 text-xs lg:table-cell">
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-3 w-3" aria-hidden />
                        {registration.city}, {registration.state}
                      </span>
                    </td>
                    <td className="px-3 py-2.5 font-mono text-xs tabular-nums">
                      {formatMatchDate(registration.requestedAt)}
                    </td>
                    <td className="px-3 py-2.5">
                      <RegistrationStatusBadge status={registration.status} isMock={false} />
                    </td>
                    <td className="px-3 py-2.5 text-right">
                      {registration.status === "Pending" ? (
                        <div className="inline-flex items-center justify-end gap-2">
                          <Button
                            size="sm"
                            variant="outline"
                            className="h-8 px-2 text-xs"
                            disabled={processingRegistrationId === registration.id}
                            onClick={() => onReject(registration)}
                          >
                            <X className="mr-1 h-3.5 w-3.5" aria-hidden />
                            {processingRegistrationId === registration.id ? "Rejeitando..." : "Rejeitar"}
                          </Button>
                          <Button
                            size="sm"
                            className="h-8 px-2 text-xs"
                            disabled={processingRegistrationId === registration.id}
                            onClick={() => onApprove(registration)}
                          >
                            <Check className="mr-1 h-3.5 w-3.5" aria-hidden />
                            {processingRegistrationId === registration.id ? "Aprovando..." : "Aprovar"}
                          </Button>
                        </div>
                      ) : (
                        <span className="text-[11px] text-muted-foreground">Decidido</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </section>
  );
}
