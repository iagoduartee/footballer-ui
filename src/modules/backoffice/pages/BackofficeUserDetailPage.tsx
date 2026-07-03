import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, KeyRound, Pencil, UserX } from "lucide-react";
import { useAuth } from "@/core/auth/AuthContext";
import { BackofficeEditUserDialog } from "@/modules/backoffice/components/BackofficeEditUserDialog";
import { BackofficeLoadingState } from "@/modules/backoffice/components/BackofficeLoadingState";
import { BackofficeResetPasswordDialog } from "@/modules/backoffice/components/BackofficeResetPasswordDialog";
import { useAdminUserDetailQuery } from "@/modules/backoffice/queries/useAdminUserDetailQuery";
import {
  useBanAdminUserMutation,
  useResetAdminUserPasswordMutation,
  useUnbanAdminUserMutation,
  useUpdateAdminUserMutation,
} from "@/modules/backoffice/queries/useAdminUserMutations";
import { getDefaultRoleLabel } from "@/modules/backoffice/utils/admin-labels";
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

function ProfileBadge({ label, active }: { label: string; active: boolean }) {
  return (
    <span
      className={
        active
          ? "inline-flex rounded-full border border-primary/30 bg-primary/10 px-2.5 py-1 text-xs font-semibold text-primary"
          : "inline-flex rounded-full border border-border bg-muted/40 px-2.5 py-1 text-xs font-semibold text-muted-foreground"
      }
    >
      {label}
    </span>
  );
}

export function BackofficeUserDetailPage() {
  const { id = "" } = useParams();
  const { user: currentUser } = useAuth();
  const { data, isLoading, error } = useAdminUserDetailQuery(id);
  const updateMutation = useUpdateAdminUserMutation(id);
  const banMutation = useBanAdminUserMutation(id);
  const unbanMutation = useUnbanAdminUserMutation(id);
  const resetPasswordMutation = useResetAdminUserPasswordMutation(id);

  const [editOpen, setEditOpen] = useState(false);
  const [resetPasswordOpen, setResetPasswordOpen] = useState(false);
  const [banConfirmOpen, setBanConfirmOpen] = useState(false);
  const [actionError, setActionError] = useState<string | null>(null);

  const isSelf = currentUser?.id === id;

  const handleBan = async () => {
    setActionError(null);
    try {
      await banMutation.mutateAsync();
      setBanConfirmOpen(false);
    } catch (banError) {
      setActionError(banError instanceof Error ? banError.message : String(banError));
    }
  };

  const handleUnban = async () => {
    setActionError(null);
    try {
      await unbanMutation.mutateAsync();
    } catch (unbanError) {
      setActionError(unbanError instanceof Error ? unbanError.message : String(unbanError));
    }
  };

  return (
    <div>
      <Link
        to="/backoffice/usuarios"
        className="mb-4 inline-flex items-center gap-1 text-sm font-medium text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden />
        Voltar para usuários
      </Link>

      {isLoading && <BackofficeLoadingState />}
      {error && (
        <FeedbackBox
          variant="error"
          title="Não foi possível carregar o usuário"
          description={error instanceof Error ? error.message : String(error)}
        />
      )}
      {actionError && (
        <div className="mb-4">
          <FeedbackBox variant="error" title="Ação não concluída" description={actionError} />
        </div>
      )}

      {data && (
        <div className="space-y-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-widest text-muted-foreground">Usuário</p>
              <div className="mt-1 flex flex-wrap items-center gap-2">
                <h1 className="font-display text-3xl font-bold">{data.user.name}</h1>
                {data.user.isBanned && (
                  <span className="rounded-full border border-destructive/30 bg-destructive/10 px-2.5 py-1 text-xs font-semibold text-destructive">
                    Desativado
                  </span>
                )}
              </div>
              <p className="mt-1 text-sm text-muted-foreground">{data.user.email}</p>
            </div>

            <div className="flex flex-wrap gap-2">
              <Button type="button" variant="outline" onClick={() => setEditOpen(true)}>
                <Pencil className="mr-2 h-4 w-4" />
                Editar
              </Button>
              <Button type="button" variant="outline" onClick={() => setResetPasswordOpen(true)}>
                <KeyRound className="mr-2 h-4 w-4" />
                Redefinir senha
              </Button>
              {data.user.isBanned ? (
                <Button
                  type="button"
                  variant="outline"
                  onClick={handleUnban}
                  disabled={unbanMutation.isPending}
                >
                  Reativar
                </Button>
              ) : (
                <Button
                  type="button"
                  variant="destructive"
                  onClick={() => setBanConfirmOpen(true)}
                  disabled={isSelf || banMutation.isPending}
                >
                  <UserX className="mr-2 h-4 w-4" />
                  Desativar
                </Button>
              )}
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-xl border border-border bg-card p-5">
              <h2 className="font-display text-lg font-semibold">Dados da conta</h2>
              <dl className="mt-4 space-y-3 text-sm">
                <div className="flex justify-between gap-4">
                  <dt className="text-muted-foreground">Papel ativo</dt>
                  <dd className="font-medium">{getDefaultRoleLabel(data.user.defaultRole)}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-muted-foreground">Usuário</dt>
                  <dd className="font-medium">
                    {data.user.username ? `@${data.user.username}` : "—"}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-muted-foreground">Nascimento</dt>
                  <dd className="font-medium">{formatMatchDate(data.user.birthdate)}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-muted-foreground">Criado em</dt>
                  <dd className="font-medium">
                    {data.user.createdAt ? formatMatchDate(data.user.createdAt) : "—"}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-muted-foreground">Cidade</dt>
                  <dd className="font-medium">{data.user.city ?? "—"}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-muted-foreground">Estado</dt>
                  <dd className="font-medium">{data.user.state ?? "—"}</dd>
                </div>
              </dl>
            </div>

            <div className="rounded-xl border border-border bg-card p-5">
              <h2 className="font-display text-lg font-semibold">Perfis vinculados</h2>
              <div className="mt-4 flex flex-wrap gap-2">
                <ProfileBadge label="Jogador" active={Boolean(data.profiles.player)} />
                <ProfileBadge label="Técnico" active={Boolean(data.profiles.coach)} />
                <ProfileBadge
                  label="Organizador"
                  active={Boolean(data.profiles.competitionOrganizer)}
                />
              </div>

              <dl className="mt-5 space-y-3 text-sm">
                {data.profiles.player && (
                  <div className="flex justify-between gap-4">
                    <dt className="text-muted-foreground">Perfil de jogador</dt>
                    <dd className="font-medium">{data.profiles.player.id}</dd>
                  </div>
                )}
                {data.profiles.coach && (
                  <>
                    <div className="flex justify-between gap-4">
                      <dt className="text-muted-foreground">Perfil de técnico</dt>
                      <dd className="font-medium">{data.profiles.coach.id}</dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-muted-foreground">Licença</dt>
                      <dd className="font-medium">{data.profiles.coach.licenseLevel}</dd>
                    </div>
                  </>
                )}
                {data.profiles.competitionOrganizer && (
                  <div className="flex justify-between gap-4">
                    <dt className="text-muted-foreground">Organização</dt>
                    <dd className="font-medium">{data.profiles.competitionOrganizer.name}</dd>
                  </div>
                )}
              </dl>
            </div>
          </div>

          {data.user.about && (
            <div className="rounded-xl border border-border bg-card p-5">
              <h2 className="font-display text-lg font-semibold">Sobre</h2>
              <p className="mt-3 text-sm text-muted-foreground">{data.user.about}</p>
            </div>
          )}

          <BackofficeEditUserDialog
            open={editOpen}
            onOpenChange={setEditOpen}
            user={data.user}
            isSubmitting={updateMutation.isPending}
            onSubmit={(input) => updateMutation.mutateAsync(input)}
          />

          <BackofficeResetPasswordDialog
            open={resetPasswordOpen}
            onOpenChange={setResetPasswordOpen}
            userName={data.user.name}
            isSubmitting={resetPasswordMutation.isPending}
            onSubmit={(password) => resetPasswordMutation.mutateAsync(password)}
          />

          <AlertDialog open={banConfirmOpen} onOpenChange={setBanConfirmOpen}>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Desativar usuário?</AlertDialogTitle>
                <AlertDialogDescription>
                  {data.user.name} não poderá mais entrar na plataforma. Você pode reativar depois.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel disabled={banMutation.isPending}>Voltar</AlertDialogCancel>
                <AlertDialogAction
                  onClick={(event) => {
                    event.preventDefault();
                    void handleBan();
                  }}
                  disabled={banMutation.isPending}
                  className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                >
                  Desativar
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
      )}
    </div>
  );
}
