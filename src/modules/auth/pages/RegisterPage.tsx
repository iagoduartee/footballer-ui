import { Link } from "react-router-dom";
import { AtSign, Calendar, Loader2, Lock, Mail, User } from "lucide-react";
import { AuthField } from "@/modules/auth/components/AuthField";
import { AuthShell } from "@/modules/auth/components/AuthShell";
import { useRegisterForm } from "@/modules/auth/hooks/useRegisterForm";
import { FeedbackBox } from "@/shared/components/FeedbackBox";
import { Button } from "@/shared/components/ui/button";

const asideCards = [
  { title: "Jogador", description: "Mostre carreira" },
  { title: "Técnico", description: "Monte elenco" },
  { title: "Organizador", description: "Crie torneios" },
];

export function RegisterPage() {
  const { form, setField, error, isSubmitting, handleSubmit } = useRegisterForm();

  return (
    <AuthShell
      reverse
      asideEyebrow="Junte-se ao Footballer+"
      asideTitle={
        <>
          Uma conta.
          <br />
          Todas as oportunidades.
        </>
      }
      asideDescription="Cadastre-se para escolher seu perfil e ativar seu espaço no futebol."
      asideCards={asideCards}
    >
      <h1 className="font-display text-3xl">Crie sua conta</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        Depois do cadastro, você escolherá seu papel na plataforma.
      </p>

      <form onSubmit={handleSubmit} className="mt-6 space-y-3.5">
        <AuthField
          icon={User}
          label="Nome completo"
          value={form.name}
          onChange={setField("name")}
          placeholder="Nome e sobrenome"
          autoComplete="name"
        />
        <AuthField
          icon={AtSign}
          label="Nome de usuário"
          value={form.username}
          onChange={setField("username")}
          placeholder="usuario.exemplo"
          autoComplete="username"
        />
        <AuthField
          icon={Mail}
          label="E-mail"
          type="email"
          value={form.email}
          onChange={setField("email")}
          placeholder="nome@exemplo.com"
          autoComplete="email"
        />
        <AuthField
          icon={Calendar}
          label="Data de nascimento"
          type="date"
          value={form.birthdate}
          onChange={setField("birthdate")}
        />
        <AuthField
          icon={Lock}
          label="Senha"
          type="password"
          value={form.password}
          onChange={setField("password")}
          placeholder="Mínimo de 6 caracteres"
          autoComplete="new-password"
        />
        <AuthField
          icon={Lock}
          label="Confirmar senha"
          type="password"
          value={form.confirmPassword}
          onChange={setField("confirmPassword")}
          placeholder="Repita a senha"
          autoComplete="new-password"
        />

        {error && (
          <FeedbackBox variant="error" title="Não foi possível criar a conta" description={error} />
        )}

        <Button type="submit" className="h-10 w-full" disabled={isSubmitting}>
          {isSubmitting && <Loader2 className="h-4 w-4 animate-spin" />}
          Criar conta
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-muted-foreground">
        Já tem uma conta?{" "}
        <Link to="/login" className="font-semibold text-primary hover:underline">
          Entrar
        </Link>
      </p>
    </AuthShell>
  );
}
