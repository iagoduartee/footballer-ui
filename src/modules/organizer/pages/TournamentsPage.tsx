import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, MapPin, Plus, Trophy } from "lucide-react";
import { Button } from "@/shared/components/ui/button";
import { FeedbackBox, type FeedbackVariant } from "@/shared/components/FeedbackBox";
import { formatMatchDate } from "@/shared/utils";
import { CreateTournamentDialog } from "@/modules/organizer/components/CreateTournamentDialog";
import { TournamentStatusBadge } from "@/modules/organizer/components/OrganizerStatusBadges";
import { useOrganizerTournaments } from "@/modules/organizer/hooks/useOrganizerTournaments";

export function TournamentsPage() {
  const { tournaments, createTournament, isCreatingTournament, createError } =
    useOrganizerTournaments();
  const [open, setOpen] = useState(false);
  const [feedback, setFeedback] = useState<{
    variant: FeedbackVariant;
    title: string;
    description?: string;
  } | null>(null);

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
      <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-widest text-muted-foreground">Campeonatos</p>
          <h1 className="font-display text-3xl font-bold">Gerir Campeonatos</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Crie novos campeonatos e acompanhe as competições em andamento.
          </p>
        </div>
        <Button onClick={() => setOpen(true)}>
          <Plus className="mr-1 h-4 w-4" aria-hidden />
          Criar campeonato
        </Button>
      </div>

      {feedback && (
        <div className="mb-4">
          <FeedbackBox
            variant={feedback.variant}
            title={feedback.title}
            description={feedback.description}
            onDismiss={() => setFeedback(null)}
          />
        </div>
      )}
      {createError && (
        <div className="mb-4">
          <FeedbackBox variant="error" title="Não foi possível criar o campeonato" description={createError} />
        </div>
      )}

      <div className="overflow-hidden rounded-xl border border-border bg-card">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-muted/50 text-xs uppercase tracking-wider text-muted-foreground">
              <tr>
                <th className="px-3 py-2.5 text-left font-medium">Campeonato</th>
                <th className="px-3 py-2.5 text-left font-medium">Status</th>
                <th className="hidden px-3 py-2.5 text-left font-medium lg:table-cell">Local</th>
                <th className="hidden px-3 py-2.5 text-right font-medium md:table-cell">Partidas</th>
                <th className="hidden px-3 py-2.5 text-right font-medium md:table-cell">Equipas</th>
                <th className="hidden px-3 py-2.5 text-left font-medium md:table-cell">Criado em</th>
                <th className="px-3 py-2.5 text-right font-medium">Ação</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {tournaments.map((tournament) => (
                <tr key={tournament.id} className="transition-colors hover:bg-accent/40">
                    <td className="px-3 py-3 font-medium">
                      <div className="flex items-center gap-2">
                        <Trophy className="h-4 w-4 text-muted-foreground" aria-hidden />
                        <Link to={`/tournaments/${tournament.id}`} className="hover:underline">
                          {tournament.name}
                        </Link>
                      </div>
                    </td>
                    <td className="px-3 py-3">
                      <TournamentStatusBadge status={tournament.status} />
                    </td>
                    <td className="hidden px-3 py-3 text-xs text-muted-foreground lg:table-cell">
                      {tournament.city && tournament.state ? (
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="h-3.5 w-3.5" aria-hidden />
                          {tournament.city}, {tournament.state}
                        </span>
                      ) : (
                        "—"
                      )}
                    </td>
                    <td className="hidden px-3 py-3 text-right font-mono tabular-nums md:table-cell">
                      {tournament.totalMatches}
                    </td>
                    <td className="hidden px-3 py-3 text-right font-mono tabular-nums md:table-cell">
                      {tournament.approvedTeams}
                    </td>
                    <td className="hidden px-3 py-3 text-xs md:table-cell">
                      {formatMatchDate(tournament.createdAt)}
                    </td>
                    <td className="px-3 py-3 text-right">
                      <div className="inline-flex items-center justify-end gap-2">
                        <Button asChild size="sm" variant="outline">
                          <Link to={`/tournaments/${tournament.id}/hub`}>
                            Ver torneio
                          </Link>
                        </Button>
                        <Button asChild size="sm">
                          <Link to={`/tournaments/${tournament.id}`}>
                            Gerenciar <ArrowRight className="ml-1 h-3.5 w-3.5" aria-hidden />
                          </Link>
                        </Button>
                      </div>
                    </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <CreateTournamentDialog
        open={open}
        onOpenChange={setOpen}
        onCreate={createTournament}
        isSubmitting={isCreatingTournament}
        onCreated={(tournament) => {
          setFeedback({
            variant: "success",
            title: "Campeonato criado",
            description:
              tournament.city && tournament.state
                ? `${tournament.name} em ${tournament.city}, ${tournament.state} foi criado com sucesso.`
                : "O campeonato foi criado com sucesso.",
          });
        }}
      />
    </div>
  );
}
