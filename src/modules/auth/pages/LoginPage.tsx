import { Link } from "react-router-dom";
import { Loader2, Lock, Mail } from "lucide-react";
import { AuthField } from "@/modules/auth/components/AuthField";
import { AuthShell } from "@/modules/auth/components/AuthShell";
import { useLoginForm } from "@/modules/auth/hooks/useLoginForm";
import { FeedbackBox } from "@/shared/components/FeedbackBox";
import { Button } from "@/shared/components/ui/button";

const asideCards = [
  { title: "12K+", description: "Jogadores" },
  { title: "1.4K", description: "Técnicos" },
  { title: "280", description: "Torneios" },
];

export function LoginPage() {
  const { form, setField, error, isSubmitting, handleSubmit } = useLoginForm();

  return (
    <AuthShell
      asideEyebrow="Rede de futebol"
      asideTitle={
        <>
          Construa sua carreira.
          <br />
          Encontre o próximo clube.
        </>
      }
      asideDescription="Jogadores, técnicos e organizadores em uma rede profissional para o futebol moderno."
      asideCards={asideCards}
    >
      <h1 className="font-display text-3xl">Bem-vindo de volta</h1>
      <p className="mt-1 text-sm text-muted-foreground">Entre na sua conta para continuar.</p>

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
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
          icon={Lock}
          label="Senha"
          type="password"
          value={form.password}
          onChange={setField("password")}
          placeholder="Digite sua senha"
          autoComplete="current-password"
        />

        {error && (
          <FeedbackBox variant="error" title="Não foi possível entrar" description={error} />
        )}

        <Button type="submit" className="h-10 w-full" disabled={isSubmitting}>
          {isSubmitting && <Loader2 className="h-4 w-4 animate-spin" />}
          Entrar
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-muted-foreground">
        Novo no Footballer+?{" "}
        <Link to="/register" className="font-semibold text-primary hover:underline">
          Crie sua conta
        </Link>
      </p>
    </AuthShell>
  );
}
