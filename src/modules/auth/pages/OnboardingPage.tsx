import { ArrowLeft, LogOut, Trophy } from "lucide-react";
import { CoachProfileForm } from "@/modules/auth/components/CoachProfileForm";
import { OnboardingRoleCards } from "@/modules/auth/components/OnboardingRoleCards";
import { OrganizerProfileForm } from "@/modules/auth/components/OrganizerProfileForm";
import { PlayerProfileForm } from "@/modules/auth/components/PlayerProfileForm";
import { useOnboarding, type OnboardingRole } from "@/modules/auth/hooks/useOnboarding";
import { FeedbackBox } from "@/shared/components/FeedbackBox";
import { Button } from "@/shared/components/ui/button";

const roleTitle: Record<OnboardingRole, string> = {
  player: "Jogador",
  coach: "Técnico",
  organization: "Organizador",
};

export function OnboardingPage() {
  const {
    user,
    step,
    selectedRole,
    error,
    isSubmitting,
    selectRole,
    goBack,
    handleLogout,
    submitPlayerProfile,
    submitCoachProfile,
    submitOrganizerProfile,
  } = useOnboarding();

  return (
    <div className="relative min-h-screen overflow-hidden bg-background">
      <div className="absolute inset-x-0 top-0 h-64 pitch-stripes opacity-[0.06]" />
      <header className="relative flex items-center justify-between border-b border-border px-6 py-4">
        <div className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-md bg-primary text-primary-foreground">
            <Trophy className="h-5 w-5" />
          </div>
          <span className="font-display text-lg">
            Footballer<span className="text-primary">+</span>
          </span>
        </div>

        <div className="flex items-center gap-4">
          {user && (
            <span className="hidden text-xs text-muted-foreground sm:inline">
              Logado como <span className="font-medium text-foreground">{user.email}</span>
            </span>
          )}
          <Button type="button" variant="ghost" size="sm" onClick={handleLogout}>
            <LogOut className="h-3.5 w-3.5" />
            Sair
          </Button>
        </div>
      </header>

      <main className="relative mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:py-16">
        {step === "select" && (
          <>
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-primary">
                Onboarding - etapa 1 de 2
              </p>
              <h1 className="mt-3 font-display text-4xl">Escolha seu papel</h1>
              <p className="mt-2 text-sm text-muted-foreground">
                Selecione como você quer começar no Footballer+.
              </p>
            </div>

            <OnboardingRoleCards onSelect={selectRole} />
          </>
        )}

        {step === "form" && selectedRole && (
          <div className="mx-auto max-w-xl">
            <Button type="button" variant="ghost" size="sm" onClick={goBack} className="mb-6">
              <ArrowLeft className="h-3.5 w-3.5" />
              Voltar para papéis
            </Button>

            <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-primary">
              Onboarding - etapa 2 de 2
            </p>
            <h1 className="mt-3 font-display text-3xl">Perfil de {roleTitle[selectedRole]}</h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Preencha alguns dados para ativarmos seu espaço.
            </p>

            {error && (
              <FeedbackBox
                variant="error"
                title="Não foi possível criar o perfil"
                description={error}
                className="mt-6"
              />
            )}

            <div className="mt-6 rounded-xl border border-border bg-card p-6">
              {selectedRole === "player" && (
                <PlayerProfileForm isSubmitting={isSubmitting} onSubmit={submitPlayerProfile} />
              )}
              {selectedRole === "coach" && (
                <CoachProfileForm isSubmitting={isSubmitting} onSubmit={submitCoachProfile} />
              )}
              {selectedRole === "organization" && (
                <OrganizerProfileForm
                  isSubmitting={isSubmitting}
                  onSubmit={submitOrganizerProfile}
                />
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
