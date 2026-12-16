import { useEffect, useState, type ReactNode } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Loader2,
  ClipboardCheck,
  ImagePlus,
  MapPin,
  Send,
  Shield,
  Sparkles,
  Trophy,
  Users,
} from "lucide-react";
import { ApiError } from "@/core/api/errors";
import { APP_ROUTE_PATHS } from "@/core/auth/role-config";
import { Button } from "@/shared/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/shared/components/ui/dialog";
import { Input } from "@/shared/components/ui/input";
import { Textarea } from "@/shared/components/ui/textarea";
import type { CreateCoachTeamSetupInput } from "@/modules/dashboard/coach/types/coach-team-setup.types";
import { cn, toOpponentShort } from "@/shared/utils";
import { TeamBrandingFields } from "@/modules/team/components/TeamBrandingFields";
import {
  createDefaultBrandingDraft,
  isBrandingDraftValid,
  type TeamBrandingDraft,
} from "@/modules/team/lib/team-branding";

type Step = "intro" | "name" | "location" | "description" | "success";

const stepOrder: Step[] = ["intro", "name", "location", "description", "success"];

type CoachOnboardingModalProps = {
  readonly open: boolean;
  readonly onOpenChange: (open: boolean) => void;
  readonly onCreateTeam: (input: CreateCoachTeamSetupInput) => void | Promise<void>;
  readonly isSubmitting?: boolean;
};

export function CoachOnboardingModal({
  open,
  onOpenChange,
  onCreateTeam,
  isSubmitting = false,
}: CoachOnboardingModalProps) {
  const navigate = useNavigate();
  const [step, setStep] = useState<Step>("intro");
  const [name, setName] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [description, setDescription] = useState("");
  const [logoPreview, setLogoPreview] = useState<string | null>(null);
  const [brandingEnabled, setBrandingEnabled] = useState(false);
  const [brandingDraft, setBrandingDraft] = useState<TeamBrandingDraft>(createDefaultBrandingDraft);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (open) {
      setStep("intro");
      setName("");
      setCity("");
      setState("");
      setDescription("");
      setLogoPreview(null);
      setBrandingEnabled(false);
      setBrandingDraft(createDefaultBrandingDraft());
      setError(null);
    }
  }, [open]);

  const goNext = () => {
    setError(null);
    if (step === "name" && !name.trim()) {
      setError("Informe o nome do clube para continuar.");
      return;
    }
    if (step === "location" && (!city.trim() || !state.trim())) {
      setError("Cidade e estado são obrigatórios.");
      return;
    }
    if (step === "description") {
      if (brandingEnabled && !isBrandingDraftValid(brandingDraft)) {
        setError("Informe cores válidas na identidade visual ou desative a personalização.");
        return;
      }
      void (async () => {
        try {
          await onCreateTeam({
            name: name.trim(),
            city: city.trim(),
            state: state.trim().toUpperCase().slice(0, 2),
            description: description.trim() || undefined,
            logo: logoPreview,
            ...(brandingEnabled
              ? {
                  branding: {
                    primaryColor: brandingDraft.primaryColor,
                    secondaryColor: brandingDraft.secondaryColor,
                    accentColor: brandingDraft.accentColor,
                  },
                }
              : {}),
          });
          setStep("success");
        } catch (submitError) {
          setError(
            submitError instanceof ApiError
              ? submitError.message
              : "Não foi possível criar o clube. Tente novamente.",
          );
        }
      })();
      return;
    }
    const idx = stepOrder.indexOf(step);
    setStep(stepOrder[Math.min(idx + 1, stepOrder.length - 1)]);
  };

  const goBack = () => {
    setError(null);
    const idx = stepOrder.indexOf(step);
    if (idx > 0) setStep(stepOrder[idx - 1]);
  };

  const progressIndex = Math.max(0, stepOrder.indexOf(step) - 1);
  const totalFormSteps = 3;

  const handleFinish = (target: "team" | "dashboard") => {
    onOpenChange(false);
    if (target === "team") {
      void navigate(APP_ROUTE_PATHS.team);
    } else {
      void navigate(APP_ROUTE_PATHS.dashboard);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="overflow-hidden border-border/60 bg-card p-0 sm:max-w-lg">
        <div className="relative isolate">
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full bg-primary/25 blur-3xl" />
            <div className="absolute -right-16 top-10 h-56 w-56 rounded-full bg-emerald-500/20 blur-3xl" />
            <div className="pitch-stripes absolute inset-x-0 top-0 h-2 opacity-60" />
          </div>

          <div className="relative z-0 p-6 pt-12 sm:p-8 sm:pt-12">
            {step === "intro" && <IntroStep onStart={() => setStep("name")} />}

            {step !== "intro" && step !== "success" && (
              <div>
                <StepProgress current={progressIndex} total={totalFormSteps} />
                <div className="mt-6 min-h-[200px]">
                  {step === "name" && (
                    <StepShell
                      eyebrow="Passo 1 de 3"
                      title="Como se chama o seu clube?"
                      subtitle="Escolha um nome que o elenco possa representar com orgulho."
                    >
                      <label className="mb-1.5 block text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
                        Nome do clube
                      </label>
                      <Input
                        autoFocus
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Ex.: Atlético Vitória FC"
                        className="h-11 text-base"
                      />

                      <div className="mt-5">
                        <label className="mb-1.5 block text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
                          Escudo{" "}
                          <span className="text-muted-foreground/60">(opcional)</span>
                        </label>
                        <LogoPicker value={logoPreview} onChange={setLogoPreview} />
                      </div>

                      <div className="mt-5 border-t border-border/60 pt-5">
                        <div className="mb-3 flex items-center justify-between gap-2">
                          <div>
                            <p className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
                              Identidade visual{" "}
                              <span className="text-muted-foreground/60">(opcional)</span>
                            </p>
                            <p className="mt-0.5 text-[11px] text-muted-foreground">
                              Defina agora ou configure depois em Meu Time.
                            </p>
                          </div>
                          <Button
                            type="button"
                            variant={brandingEnabled ? "secondary" : "outline"}
                            size="sm"
                            className="h-8 shrink-0 text-xs"
                            onClick={() => setBrandingEnabled((current) => !current)}
                          >
                            {brandingEnabled ? "Ocultar" : "Personalizar cores"}
                          </Button>
                        </div>
                        {brandingEnabled ? (
                          <TeamBrandingFields
                            draft={brandingDraft}
                            onChange={setBrandingDraft}
                            teamName={name.trim() || "Seu clube"}
                            shortName={toOpponentShort(name.trim() || "SC")}
                            compact
                          />
                        ) : null}
                      </div>
                    </StepShell>
                  )}

                  {step === "location" && (
                    <StepShell
                      eyebrow="Passo 2 de 3"
                      title="Onde vocês jogam?"
                      subtitle="Sua base — usada para sugerir campeonatos da região."
                    >
                      <div className="grid grid-cols-3 gap-3">
                        <div className="col-span-2">
                          <label className="mb-1.5 block text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
                            Cidade
                          </label>
                          <Input
                            autoFocus
                            value={city}
                            onChange={(e) => setCity(e.target.value)}
                            placeholder="Ex.: São Paulo"
                            className="h-11"
                          />
                        </div>
                        <div>
                          <label className="mb-1.5 block text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
                            UF
                          </label>
                          <Input
                            value={state}
                            onChange={(e) => setState(e.target.value)}
                            placeholder="SP"
                            maxLength={2}
                            className="h-11 uppercase"
                          />
                        </div>
                      </div>
                      <p className="mt-3 inline-flex items-center gap-1.5 text-[11px] text-muted-foreground">
                        <MapPin className="h-3 w-3 text-primary" aria-hidden />
                        Priorizamos campeonatos próximos a você.
                      </p>
                    </StepShell>
                  )}

                  {step === "description" && (
                    <StepShell
                      eyebrow="Passo 3 de 3"
                      title="Conte um pouco sobre o clube"
                      subtitle="Um texto curto ajuda jogadores a decidir. Você pode editar depois."
                    >
                      <label className="mb-1.5 block text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
                        Descrição{" "}
                        <span className="text-muted-foreground/60">(opcional)</span>
                      </label>
                      <Textarea
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        placeholder="Fundado por apaixonados pelo futsal, foco no jogo coletivo e formação de jovens..."
                        className="min-h-[120px] resize-none"
                      />
                    </StepShell>
                  )}
                </div>

                {error ? (
                  <p className="mt-3 text-xs font-medium text-destructive">{error}</p>
                ) : null}

                <div className="mt-6 flex items-center justify-between gap-3">
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={goBack}
                    disabled={isSubmitting}
                    className="text-muted-foreground"
                  >
                    <ArrowLeft className="mr-1 h-4 w-4" aria-hidden />
                    Voltar
                  </Button>
                  <Button
                    type="button"
                    onClick={goNext}
                    disabled={isSubmitting}
                    className="min-w-[140px]"
                  >
                    {step === "description" ? (
                      isSubmitting ? (
                        <>
                          <Loader2 className="mr-1.5 h-4 w-4 animate-spin" aria-hidden />
                          Criando...
                        </>
                      ) : (
                        <>
                          <Sparkles className="mr-1.5 h-4 w-4" aria-hidden />
                          Criar clube
                        </>
                      )
                    ) : (
                      <>
                        Continuar
                        <ArrowRight className="ml-1 h-4 w-4" aria-hidden />
                      </>
                    )}
                  </Button>
                </div>
              </div>
            )}

            {step === "success" && (
              <SuccessStep
                teamName={name}
                logo={logoPreview}
                onGoToTeam={() => handleFinish("team")}
                onGoToDashboard={() => handleFinish("dashboard")}
              />
            )}
          </div>
        </div>
        <DialogTitle className="sr-only">Criar seu clube</DialogTitle>
        <DialogDescription className="sr-only">
          Fluxo guiado para criar o primeiro clube como técnico.
        </DialogDescription>
      </DialogContent>
    </Dialog>
  );
}

function IntroStep({ onStart }: { readonly onStart: () => void }) {
  const perks = [
    { icon: Send, label: "Convidar jogadores para o elenco" },
    { icon: Trophy, label: "Inscrever-se em campeonatos" },
    { icon: ClipboardCheck, label: "Avaliar desempenho nas partidas" },
    { icon: Users, label: "Gerenciar o elenco completo" },
  ];

  return (
    <div className="text-center">
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-primary/30 bg-gradient-to-br from-primary/30 to-emerald-600/20 shadow-[0_0_40px_-8px_hsl(var(--primary)/0.6)]">
        <Shield className="h-8 w-8 text-primary" aria-hidden />
      </div>
      <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.2em] text-primary">
        Bem-vindo, técnico
      </p>
      <h2 className="mt-2 font-display text-3xl font-bold leading-tight sm:text-[2rem]">
        Falta um passo antes de
        <br className="hidden sm:block" />
        entrar em campo.
      </h2>
      <p className="mx-auto mt-3 max-w-sm text-sm text-muted-foreground">
        Crie seu clube para montar o elenco, participar de competições e gerenciar cada
        partida em um só lugar.
      </p>

      <ul className="mx-auto mt-6 grid max-w-sm grid-cols-1 gap-2 text-left sm:grid-cols-2">
        {perks.map(({ icon: Icon, label }) => (
          <li
            key={label}
            className="flex items-center gap-2 rounded-lg border border-border/60 bg-background/40 px-3 py-2 text-xs"
          >
            <Icon className="h-3.5 w-3.5 shrink-0 text-primary" aria-hidden />
            <span className="text-foreground/90">{label}</span>
          </li>
        ))}
      </ul>

      <Button type="button" onClick={onStart} size="lg" className="mt-7 h-12 w-full text-base font-semibold">
        Criar meu clube
        <ArrowRight className="ml-2 h-4 w-4" aria-hidden />
      </Button>
      <p className="mt-3 text-[11px] text-muted-foreground">Leva menos de um minuto</p>
    </div>
  );
}

function StepShell({
  eyebrow,
  title,
  subtitle,
  children,
}: {
  readonly eyebrow: string;
  readonly title: string;
  readonly subtitle: string;
  readonly children: ReactNode;
}) {
  return (
    <div>
      <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-primary">{eyebrow}</p>
      <h3 className="mt-1.5 font-display text-2xl font-bold leading-tight">{title}</h3>
      <p className="mt-1 text-sm text-muted-foreground">{subtitle}</p>
      <div className="mt-5">{children}</div>
    </div>
  );
}

function StepProgress({ current, total }: { readonly current: number; readonly total: number }) {
  return (
    <div className="flex items-center gap-1.5">
      {Array.from({ length: total }).map((_, i) => (
        <div
          key={i}
          className={cn(
            "h-1 flex-1 rounded-full transition-colors",
            i <= current ? "bg-primary" : "bg-border",
          )}
        />
      ))}
    </div>
  );
}

function LogoPicker({
  value,
  onChange,
}: {
  readonly value: string | null;
  readonly onChange: (value: string | null) => void;
}) {
  const handleFile = (file: File) => {
    const reader = new FileReader();
    reader.onload = () => onChange(typeof reader.result === "string" ? reader.result : null);
    reader.readAsDataURL(file);
  };

  return (
    <div className="flex items-center gap-3">
      <label
        className={cn(
          "group relative flex h-16 w-16 cursor-pointer items-center justify-center overflow-hidden rounded-xl border border-dashed border-border bg-background/50 transition-colors hover:border-primary/60 hover:bg-accent",
          value && "border-solid border-primary/40",
        )}
      >
        {value ? (
          <img src={value} alt="Visualização do escudo" className="h-full w-full object-cover" />
        ) : (
          <ImagePlus
            className="h-5 w-5 text-muted-foreground transition-colors group-hover:text-primary"
            aria-hidden
          />
        )}
        <input
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) handleFile(file);
          }}
        />
      </label>
      <div className="flex-1 text-xs text-muted-foreground">
        Envie um escudo ou pule — você pode adicionar depois nas configurações do clube.
        {value ? (
          <button
            type="button"
            onClick={() => onChange(null)}
            className="mt-1 block text-[11px] font-medium text-destructive hover:underline"
          >
            Remover
          </button>
        ) : null}
      </div>
    </div>
  );
}

function SuccessStep({
  teamName,
  logo,
  onGoToTeam,
  onGoToDashboard,
}: {
  readonly teamName: string;
  readonly logo: string | null;
  readonly onGoToTeam: () => void;
  readonly onGoToDashboard: () => void;
}) {
  return (
    <div className="text-center">
      <div className="relative mx-auto flex h-20 w-20 items-center justify-center">
        <div className="absolute inset-0 animate-ping rounded-full bg-primary/30" />
        <div className="relative flex h-20 w-20 items-center justify-center overflow-hidden rounded-2xl border border-primary/40 bg-gradient-to-br from-primary/40 to-emerald-600/20 shadow-[0_0_50px_-10px_hsl(var(--primary)/0.7)]">
          {logo ? (
            <img src={logo} alt="" className="h-full w-full object-cover" />
          ) : (
            <CheckCircle2 className="h-10 w-10 text-primary" aria-hidden />
          )}
        </div>
      </div>
      <h2 className="mt-6 font-display text-3xl font-bold">Seu clube está pronto.</h2>
      <p className="mt-2 text-sm text-muted-foreground">
        <span className="font-medium text-foreground">{teamName}</span> já está em campo. Hora de
        montar o elenco.
      </p>

      <div className="mt-6 flex flex-col gap-2 sm:flex-row">
        <Button type="button" onClick={onGoToTeam} className="h-11 flex-1 text-sm font-semibold">
          <Users className="mr-1.5 h-4 w-4" aria-hidden />
          Ir para minha equipe
        </Button>
        <Button
          type="button"
          onClick={onGoToDashboard}
          variant="outline"
          className="h-11 flex-1 text-sm"
        >
          Abrir dashboard
        </Button>
      </div>
    </div>
  );
}
