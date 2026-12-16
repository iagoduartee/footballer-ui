import { useEffect, useState, type FormEvent } from "react";
import { Loader2 } from "lucide-react";
import type { BackendUserRole } from "@/core/auth/types";
import type { AdminUserDetail } from "@/modules/backoffice/types/admin.types";
import { ADMIN_USER_ROLE_OPTIONS } from "@/modules/backoffice/types/admin.types";
import { Button } from "@/shared/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/shared/components/ui/dialog";
import { Input } from "@/shared/components/ui/input";
import { Textarea } from "@/shared/components/ui/textarea";

type BackofficeEditUserDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  user: AdminUserDetail["user"];
  onSubmit: (input: {
    name: string;
    email: string;
    username: string | null;
    defaultRole: BackendUserRole | null;
    birthdate: string;
    city: string | null;
    state: string | null;
    about: string | null;
  }) => Promise<void>;
  isSubmitting?: boolean;
};

export function BackofficeEditUserDialog({
  open,
  onOpenChange,
  user,
  onSubmit,
  isSubmitting = false,
}: BackofficeEditUserDialogProps) {
  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);
  const [username, setUsername] = useState(user.username ?? "");
  const [defaultRole, setDefaultRole] = useState<BackendUserRole | "">(user.defaultRole ?? "");
  const [birthdate, setBirthdate] = useState(user.birthdate);
  const [city, setCity] = useState(user.city ?? "");
  const [state, setState] = useState(user.state ?? "");
  const [about, setAbout] = useState(user.about ?? "");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    setName(user.name);
    setEmail(user.email);
    setUsername(user.username ?? "");
    setDefaultRole(user.defaultRole ?? "");
    setBirthdate(user.birthdate);
    setCity(user.city ?? "");
    setState(user.state ?? "");
    setAbout(user.about ?? "");
    setError(null);
  }, [open, user]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);

    if (!name.trim() || !email.trim()) {
      setError("Nome e e-mail são obrigatórios.");
      return;
    }

    try {
      await onSubmit({
        name: name.trim(),
        email: email.trim(),
        username: username.trim() ? username.trim().replace(/^@/, "").toLowerCase() : null,
        defaultRole: defaultRole || null,
        birthdate,
        city: city.trim() || null,
        state: state.trim().toUpperCase() || null,
        about: about.trim() || null,
      });
      onOpenChange(false);
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : String(submitError));
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Editar usuário</DialogTitle>
          <DialogDescription>Atualize os dados da conta de {user.name}.</DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium" htmlFor="edit-user-name">
              Nome
            </label>
            <Input
              id="edit-user-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Nome e sobrenome"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium" htmlFor="edit-user-email">
              E-mail
            </label>
            <Input
              id="edit-user-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="nome@exemplo.com"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium" htmlFor="edit-user-username">
              Usuário
            </label>
            <Input
              id="edit-user-username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="usuario.exemplo"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium" htmlFor="edit-user-role">
              Papel ativo
            </label>
            <select
              id="edit-user-role"
              value={defaultRole}
              onChange={(e) => setDefaultRole(e.target.value as BackendUserRole | "")}
              className="h-10 w-full rounded-md border border-border bg-background px-3 text-sm"
            >
              <option value="">Sem papel</option>
              {ADMIN_USER_ROLE_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <label className="text-sm font-medium" htmlFor="edit-user-birthdate">
                Nascimento
              </label>
              <Input
                id="edit-user-birthdate"
                type="date"
                value={birthdate}
                onChange={(e) => setBirthdate(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium" htmlFor="edit-user-state">
                Estado (UF)
              </label>
              <Input
                id="edit-user-state"
                value={state}
                onChange={(e) => setState(e.target.value)}
                maxLength={2}
                placeholder="Ex.: SP"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium" htmlFor="edit-user-city">
              Cidade
            </label>
            <Input
              id="edit-user-city"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder="Ex.: São Paulo"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium" htmlFor="edit-user-about">
              Sobre
            </label>
            <Textarea
              id="edit-user-about"
              value={about}
              onChange={(e) => setAbout(e.target.value)}
              placeholder="Breve apresentação do usuário..."
            />
          </div>

          {error && <p className="text-sm text-destructive">{error}</p>}

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancelar
            </Button>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Salvar
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
