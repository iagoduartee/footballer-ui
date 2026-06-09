import { ArrowRight, Building2, User, Users } from "lucide-react";
import type { OnboardingRole } from "@/modules/auth/hooks/useOnboarding";
import { cn } from "@/shared/utils";

type RoleCard = {
  key: OnboardingRole;
  label: string;
  tagline: string;
  description: string;
  icon: typeof User;
};

const roleCards: RoleCard[] = [
  {
    key: "player",
    label: "Jogador",
    icon: User,
    tagline: "Dentro de campo",
    description: "Receba convites, acompanhe sua performance e construa sua carreira.",
  },
  {
    key: "coach",
    label: "Técnico",
    icon: Users,
    tagline: "No banco",
    description: "Gerencie equipes, convide jogadores e avalie performances.",
  },
  {
    key: "organization",
    label: "Organizador",
    icon: Building2,
    tagline: "Na competição",
    description: "Crie torneios, gerencie partidas e organize competições.",
  },
];

type OnboardingRoleCardsProps = {
  onSelect: (role: OnboardingRole) => void;
};

export function OnboardingRoleCards({ onSelect }: OnboardingRoleCardsProps) {
  return (
    <div className="mt-10 grid gap-4 md:grid-cols-3">
      {roleCards.map((role) => (
        <button
          key={role.key}
          type="button"
          onClick={() => onSelect(role.key)}
          className={cn(
            "group relative flex flex-col rounded-xl border border-border bg-card p-6 text-left transition-all",
            "hover:-translate-y-0.5 hover:border-primary/60 hover:shadow-lg hover:shadow-primary/5",
          )}
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/15 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
            <role.icon className="h-6 w-6" />
          </div>
          <p className="mt-5 text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
            {role.tagline}
          </p>
          <h2 className="mt-1 font-display text-2xl">{role.label}</h2>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{role.description}</p>
          <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
            Continuar
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </span>
        </button>
      ))}
    </div>
  );
}
