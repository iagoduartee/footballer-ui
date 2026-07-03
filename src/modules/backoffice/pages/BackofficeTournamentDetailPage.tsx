import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, MapPin, Pencil, Trophy, XCircle } from "lucide-react";
import { TournamentStatusBadge } from "@/modules/organizer/components/OrganizerStatusBadges";
import { BackofficeEditTournamentDialog } from "@/modules/backoffice/components/BackofficeEditTournamentDialog";
import { BackofficeLoadingState } from "@/modules/backoffice/components/BackofficeLoadingState";
import { useAdminTournamentDetailQuery } from "@/modules/backoffice/queries/useAdminTournamentDetailQuery";
import {
  useCancelAdminTournamentMutation,
  useUpdateAdminTournamentMutation,
} from "@/modules/backoffice/queries/useAdminTournamentMutations";
import { mapBackendTournamentStatus } from "@/modules/backoffice/utils/admin-labels";
import { FeedbackBox } from "@/shared/components/FeedbackBox";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/shared/components/ui/alert-dialog";
import { Button } from "@/shared/components/ui/button";
import { formatMatchDate } from "@/shared/utils";

function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-4 text-sm">
      <dt className="text-muted-foreground">{label}</dt>
      <dd className="text-right font-medium">{value}</dd>
    </div>
  );
}

export function BackofficeTournamentDetailPage() {
  const { id = "" } = useParams();
  const { data, isLoading, error } = useAdminTournamentDetailQuery(id);
  const updateMutation = useUpdateAdminTournamentMutation(id);
  const cancelMutation = useCancelAdminTournamentMutation(id);

  const [editOpen, setEditOpen] = useState(false);
  const [cancelConfirmOpen, setCancelConfirmOpen] = useState(false);
  const [actionError, setActionError] = useState<string | null>(null);

  const uiStatus = data ? mapBackendTournamentStatus(data.status) : null;
  const canEdit = data?.status === "UPCOMING";
  const canCancel =
    data?.status === "UPCOMING" || data?.status === "IN_PROGRESS";

  const handleCancel = async () => {
    setActionError(null);
    try {
      await cancelMutation.mutateAsync();
      setCancelConfirmOpen(false);
    } catch (cancelError) {
      setActionError(cancelError instanceof Error ? cancelError.message : String(cancelError));
    }
  };

  return (
    <div>
      <Link
        to="/backoffice/campeonatos"
        className="mb-4 inline-flex items-center gap-1 text-sm font-medium text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden />
        Voltar para campeonatos
      </Link>

      {isLoading && <BackofficeLoadingState />}
      {error && (
        <FeedbackBox
          variant="error"
          title="Não foi possível carregar o campeonato"
          description={error instanceof Error ? error.message : String(error)}
        />
      )}
      {actionError && (
        <div className="mb-4">
          <FeedbackBox variant="error" title="Ação não concluída" description={actionError} />
        </div>
      )}

      {data && uiStatus && (
        <div className="space-y-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-widest text-muted-foreground">Campeonato</p>
              <div className="mt-1 flex items-center gap-2">
                <Trophy className="h-5 w-5 text-muted-foreground" aria-hidden />
                <h1 className="font-display text-3xl font-bold">{data.name}</h1>
              </div>
              <div className="mt-2 flex items-center gap-1 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4" aria-hidden />
                {data.city}, {data.state}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <TournamentStatusBadge status={uiStatus} />
              {canEdit && (
                <Button type="button" variant="outline" onClick={() => setEditOpen(true)}>
                  <Pencil className="mr-2 h-4 w-4" />
                  Editar
                </Button>
              )}
              {canCancel && (
                <Button
                  type="button"
                  variant="destructive"
                  onClick={() => setCancelConfirmOpen(true)}
                  disabled={cancelMutation.isPending}
                >
                  <XCircle className="mr-2 h-4 w-4" />
                  Cancelar
                </Button>
              )}
            </div>
          </div>

          {data.description && (
            <div className="rounded-xl border border-border bg-card p-5">
              <h2 className="font-display text-lg font-semibold">Descrição</h2>
              <p className="mt-3 text-sm text-muted-foreground">{data.description}</p>
            </div>
          )}

          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-xl border border-border bg-card p-5">
              <h2 className="font-display text-lg font-semibold">Informações gerais</h2>
              <dl className="mt-4 space-y-3">
                <DetailRow label="Organizador" value={data.organizerName} />
                <DetailRow label="Tipo" value={data.type} />
                <DetailRow label="Formato" value={data.leagueFormat} />
                <DetailRow label="Início" value={formatMatchDate(data.startDate)} />
                <DetailRow label="Fim" value={formatMatchDate(data.endDate)} />
                <DetailRow
                  label="Campeão"
                  value={data.championTeamName ?? "Ainda não definido"}
                />
              </dl>
            </div>

            <div className="rounded-xl border border-border bg-card p-5">
              <h2 className="font-display text-lg font-semibold">Histórico</h2>
              <dl className="mt-4 space-y-3">
                <DetailRow
                  label="Iniciado em"
                  value={data.startedAt ? formatMatchDate(data.startedAt) : "—"}
                />
                <DetailRow
                  label="Finalizado em"
                  value={data.finishedAt ? formatMatchDate(data.finishedAt) : "—"}
                />
                <DetailRow label="Criado em" value={formatMatchDate(data.createdAt)} />
                <DetailRow label="Atualizado em" value={formatMatchDate(data.updatedAt)} />
              </dl>
            </div>
          </div>

          <BackofficeEditTournamentDialog
            open={editOpen}
            onOpenChange={setEditOpen}
            tournament={data}
            isSubmitting={updateMutation.isPending}
            onSubmit={(input) => updateMutation.mutateAsync(input)}
          />

          <AlertDialog open={cancelConfirmOpen} onOpenChange={setCancelConfirmOpen}>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Cancelar campeonato?</AlertDialogTitle>
                <AlertDialogDescription>
                  O campeonato {data.name} será marcado como cancelado e as partidas em aberto serão
                  canceladas.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel disabled={cancelMutation.isPending}>Voltar</AlertDialogCancel>
                <AlertDialogAction
                  onClick={(event) => {
                    event.preventDefault();
                    void handleCancel();
                  }}
                  disabled={cancelMutation.isPending}
                  className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                >
                  Cancelar campeonato
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
      )}
    </div>
  );
}
