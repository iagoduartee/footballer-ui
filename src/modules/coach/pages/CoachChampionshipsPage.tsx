import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Calendar,
  ClipboardList,
  Filter,
  Lock,
  MapPin,
  Medal,
  Search,
  Trophy,
  Users,
  X,
} from "lucide-react";
import { useAuth } from "@/core/auth/AuthContext";
import { ApiError } from "@/core/api/errors";
import { FeedbackBox, type FeedbackVariant } from "@/shared/components/FeedbackBox";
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/shared/components/ui/tabs";
import { formatMatchDate } from "@/shared/utils";
import { BR_STATES } from "@/modules/coach/data/mock-championships";
import { ChampionshipCard } from "@/modules/coach/components/ChampionshipCard";
import {
  ChampionshipStatusBadge,
  RegistrationBadge,
} from "@/modules/coach/components/ChampionshipStatusBadge";
import { useCoachChampionshipDiscovery } from "@/modules/coach/hooks/useCoachChampionshipDiscovery";
import { useCoachTeamRegistrations } from "@/modules/coach/hooks/useCoachTeamRegistrations";
import { useCoachTournamentSearchQuery } from "@/modules/coach/queries/useCoachTournamentSearchQuery";
import { useTeamPageData } from "@/modules/team/hooks/useTeamPageData";
import type { Championship, ChampionshipStatus } from "@/modules/coach/types/championship.types";

type DetailsStatProps = {
  readonly icon: typeof MapPin;
  readonly label: string;
  readonly value: string;
};

function DetailsStat({ icon: Icon, label, value }: DetailsStatProps) {
  return (
    <div className="rounded-md border border-border bg-muted/20 px-3 py-2">
      <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-widest text-muted-foreground">
        <Icon className="h-3 w-3" aria-hidden />
        {label}
      </div>
      <div className="mt-0.5 text-sm font-semibold">{value}</div>
    </div>
  );
}

export function CoachChampionshipsPage() {
  const navigate = useNavigate();
  const { role } = useAuth();
  const { data: team } = useTeamPageData();
  const teamName = team?.name ?? "Meu time";
  const {
    name,
    city,
    state,
    status,
    setName,
    setCity,
    setState,
    setStatus,
    hasActiveFilters,
    clearFilters,
  } = useCoachChampionshipDiscovery();
  const {
    registrationsByTournamentId,
    myRegistrations,
    register,
    isLoadingRegistrations,
    registrationsError,
    isRegistering,
  } = useCoachTeamRegistrations();
  const discoverQuery = useCoachTournamentSearchQuery({
    name,
    city,
    state,
    status,
  });
  const [activeTab, setActiveTab] = useState("discover");
  const [confirmTarget, setConfirmTarget] = useState<Championship | null>(null);
  const [detailsTarget, setDetailsTarget] = useState<Championship | null>(null);
  const [feedback, setFeedback] = useState<{
    variant: FeedbackVariant;
    title: string;
    description?: string;
  } | null>(null);

  if (role !== "coach") {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 text-center">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-muted">
          <Lock className="h-5 w-5 text-muted-foreground" aria-hidden />
        </div>
        <h1 className="font-display text-2xl font-bold">Área do técnico</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Troque para o papel de técnico para explorar e inscrever sua equipe em campeonatos.
        </p>
      </div>
    );
  }

  const discoverChampionships = discoverQuery.data ?? [];
  const discoverErrorMessage =
    discoverQuery.error instanceof Error
      ? discoverQuery.error.message
      : discoverQuery.error
        ? String(discoverQuery.error)
        : null;

  const handleRegister = async () => {
    if (!confirmTarget) return;
    try {
      await register(confirmTarget.id);
      setFeedback({
        variant: "success",
        title: "Inscrição enviada",
        description: `${teamName} solicitou participação no campeonato ${confirmTarget.name}. Aguarde aprovação do organizador.`,
      });
      setConfirmTarget(null);
    } catch (error) {
      const description =
        error instanceof ApiError ? error.message : "Não foi possível enviar a inscrição. Tente novamente.";
      setFeedback({
        variant: "error",
        title: "Falha ao inscrever equipe",
        description,
      });
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
      <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-widest text-muted-foreground">Técnico - Campeonatos</p>
          <h1 className="font-display text-3xl font-bold">Campeonatos</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Explore competições abertas e acompanhe as inscrições de{" "}
            <span className="font-medium text-foreground">{teamName}</span>.
          </p>
        </div>
        <div className="inline-flex items-center gap-2 rounded-md border border-border bg-card px-3 py-1.5 text-xs text-muted-foreground">
          <Trophy className="h-3.5 w-3.5 text-primary" aria-hidden />
          <span className="font-mono tabular-nums text-foreground">{discoverChampionships.length}</span>
          <span>campeonatos visíveis</span>
        </div>
      </div>

      {feedback ? (
        <div className="mb-4">
          <FeedbackBox
            variant={feedback.variant}
            title={feedback.title}
            description={feedback.description}
            onDismiss={() => setFeedback(null)}
          />
        </div>
      ) : null}

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="mb-5 h-auto flex-wrap bg-muted p-1">
          <TabsTrigger value="discover" className="gap-1.5 text-xs data-[state=active]:bg-card">
            <Trophy className="h-3.5 w-3.5" aria-hidden />
            Descoberta
            <span className="ml-0.5 inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-muted-foreground/20 px-1 text-[10px] font-semibold">
              {discoverChampionships.length}
            </span>
          </TabsTrigger>
          <TabsTrigger value="registrations" className="gap-1.5 text-xs data-[state=active]:bg-card">
            <ClipboardList className="h-3.5 w-3.5" aria-hidden />
            Minhas inscrições
            <span className="ml-0.5 inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-muted-foreground/20 px-1 text-[10px] font-semibold">
              {myRegistrations.length}
            </span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="discover" className="mt-0">
          <div className="mb-5 rounded-xl border border-border bg-card p-3">
            <div className="flex items-center gap-2 border-b border-border pb-2 text-xs uppercase tracking-widest text-muted-foreground">
              <Filter className="h-3.5 w-3.5" aria-hidden />
              Filtros
            </div>
            <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_120px_140px_auto]">
              <div className="relative">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  placeholder="Buscar campeonatos..."
                  className="h-9 pl-9"
                />
              </div>
              <div className="relative">
                <MapPin className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  value={city}
                  onChange={(event) => setCity(event.target.value)}
                  placeholder="Cidade"
                  className="h-9 pl-9"
                />
              </div>
              <Select value={state} onValueChange={setState}>
                <SelectTrigger className="h-9">
                  <SelectValue placeholder="Estado" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todos os estados</SelectItem>
                  {BR_STATES.map((uf) => (
                    <SelectItem key={uf} value={uf}>
                      {uf}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select
                value={status}
                onValueChange={(value) => setStatus(value as ChampionshipStatus | "all")}
              >
                <SelectTrigger className="h-9">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Qualquer status</SelectItem>
                  <SelectItem value="Upcoming">Em breve</SelectItem>
                  <SelectItem value="In Progress">Em andamento</SelectItem>
                  <SelectItem value="Finished">Finalizado</SelectItem>
                </SelectContent>
              </Select>
              <Button
                variant="outline"
                size="sm"
                onClick={clearFilters}
                disabled={!hasActiveFilters}
                className="h-9"
              >
                <X className="mr-1 h-3.5 w-3.5" aria-hidden />
                Limpar
              </Button>
            </div>
          </div>

          {discoverErrorMessage ? (
            <div className="rounded-xl border border-destructive/30 bg-destructive/5 p-6 text-sm text-destructive">
              {discoverErrorMessage}
            </div>
          ) : discoverQuery.isLoading ? (
            <div className="rounded-xl border border-border bg-card p-6 text-sm text-muted-foreground">
              Carregando campeonatos...
            </div>
          ) : discoverChampionships.length === 0 ? (
            <div className="rounded-xl border border-dashed border-border bg-card/50 px-6 py-16 text-center">
              <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-muted">
                <Medal className="h-5 w-5 text-muted-foreground" aria-hidden />
              </div>
              <h3 className="font-display text-lg font-semibold">Nenhum campeonato encontrado</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                Tente ampliar os filtros ou remover os critérios de localização.
              </p>
              <Button variant="outline" size="sm" className="mt-4" onClick={clearFilters}>
                Limpar filtros
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
              {discoverChampionships.map((championship) => (
                <ChampionshipCard
                  key={championship.id}
                  championship={championship}
                  registration={registrationsByTournamentId[championship.id]}
                  onView={() => navigate(`/tournaments/${championship.id}/hub`)}
                  onRegister={() => setConfirmTarget(championship)}
                />
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="registrations" className="mt-0">
          {registrationsError ? (
            <div className="rounded-xl border border-destructive/30 bg-destructive/5 p-6 text-sm text-destructive">
              {registrationsError instanceof Error
                ? registrationsError.message
                : "Não foi possível carregar as inscrições."}
            </div>
          ) : isLoadingRegistrations ? (
            <div className="rounded-xl border border-border bg-card p-6 text-sm text-muted-foreground">
              Carregando inscrições...
            </div>
          ) : myRegistrations.length === 0 ? (
            <div className="rounded-xl border border-dashed border-border bg-card/50 px-6 py-16 text-center">
              <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-muted">
                <ClipboardList className="h-5 w-5 text-muted-foreground" aria-hidden />
              </div>
              <h3 className="font-display text-lg font-semibold">Nenhuma inscrição ainda</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                Você ainda não inscreveu {teamName} em campeonatos.
              </p>
              <Button
                variant="outline"
                size="sm"
                className="mt-4"
                onClick={() => setActiveTab("discover")}
              >
                Ver campeonatos
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
              {myRegistrations.map((championship) => (
                <ChampionshipCard
                  key={championship.id}
                  championship={championship}
                  registration={registrationsByTournamentId[championship.id]}
                  onView={() => navigate(`/tournaments/${championship.id}/hub`)}
                  onRegister={() => setConfirmTarget(championship)}
                />
              ))}
            </div>
          )}
        </TabsContent>
      </Tabs>

      <Dialog
        open={Boolean(confirmTarget)}
        onOpenChange={(open) => (!open ? setConfirmTarget(null) : undefined)}
      >
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Inscrever equipe</DialogTitle>
            <DialogDescription>Deseja inscrever sua equipe neste campeonato?</DialogDescription>
          </DialogHeader>
          {confirmTarget ? (
            <div className="rounded-md border border-border bg-muted/30 p-3 text-sm">
              <div className="flex items-center gap-2 font-semibold">
                <Trophy className="h-4 w-4 text-primary" aria-hidden />
                {confirmTarget.name}
              </div>
              <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
                <span className="inline-flex items-center gap-1">
                  <MapPin className="h-3 w-3" aria-hidden />
                  {confirmTarget.city}, {confirmTarget.state}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Calendar className="h-3 w-3" aria-hidden />
                  {formatMatchDate(confirmTarget.startDate)} - {formatMatchDate(confirmTarget.endDate)}
                </span>
              </div>
              <div className="mt-2 text-xs text-muted-foreground">
                Inscrevendo como <span className="font-semibold text-foreground">{teamName}</span>
              </div>
            </div>
          ) : null}
          <DialogFooter>
            <Button variant="outline" onClick={() => setConfirmTarget(null)}>
              Cancelar
            </Button>
            <Button onClick={handleRegister} disabled={isRegistering}>
              {isRegistering ? "Inscrevendo..." : "Inscrever equipe"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog
        open={Boolean(detailsTarget)}
        onOpenChange={(open) => (!open ? setDetailsTarget(null) : undefined)}
      >
        <DialogContent className="sm:max-w-lg">
          {detailsTarget ? (
            <>
              <DialogHeader>
                <div className="flex items-center gap-2">
                  <ChampionshipStatusBadge status={detailsTarget.status} />
                  <span className="text-[10px] uppercase tracking-widest text-muted-foreground">
                    {detailsTarget.organizer}
                  </span>
                </div>
                <DialogTitle className="font-display text-2xl">{detailsTarget.name}</DialogTitle>
                <DialogDescription>{detailsTarget.description}</DialogDescription>
              </DialogHeader>

              <div className="grid grid-cols-2 gap-2 text-sm">
                <DetailsStat
                  icon={MapPin}
                  label="Local"
                  value={`${detailsTarget.city}, ${detailsTarget.state}`}
                />
                <DetailsStat
                  icon={Users}
                  label="Equipes"
                  value={`${detailsTarget.registeredTeams} / ${detailsTarget.maxTeams}`}
                />
                <DetailsStat icon={Calendar} label="Inicio" value={formatMatchDate(detailsTarget.startDate)} />
                <DetailsStat icon={Calendar} label="Fim" value={formatMatchDate(detailsTarget.endDate)} />
              </div>

              <div>
                <div className="mb-2 flex items-center justify-between border-b border-border pb-1.5">
                  <h4 className="text-xs uppercase tracking-widest text-muted-foreground">
                    Próximas partidas
                  </h4>
                  <span className="text-[10px] text-muted-foreground">
                    {detailsTarget.upcomingMatches.length} agendadas
                  </span>
                </div>
                {detailsTarget.upcomingMatches.length === 0 ? (
                  <p className="py-3 text-center text-xs text-muted-foreground">
                    Nenhuma partida agendada.
                  </p>
                ) : (
                  <ul className="divide-y divide-border rounded-md border border-border">
                    {detailsTarget.upcomingMatches.map((match) => (
                      <li
                        key={match.id}
                        className="flex items-center justify-between px-3 py-2 text-sm"
                      >
                        <div className="min-w-0">
                          <div className="truncate font-medium">
                            {match.teamA} <span className="text-muted-foreground">vs</span> {match.teamB}
                          </div>
                          <div className="truncate text-xs text-muted-foreground">{match.venue}</div>
                        </div>
                        <span className="ml-2 shrink-0 text-xs font-mono tabular-nums text-muted-foreground">
                          {formatMatchDate(match.date)}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <DialogFooter>
                {registrationsByTournamentId[detailsTarget.id] ? (
                  <RegistrationBadge status={registrationsByTournamentId[detailsTarget.id]!} />
                ) : (
                  <Button
                    onClick={() => {
                      setDetailsTarget(null);
                      setConfirmTarget(detailsTarget);
                    }}
                  >
                    Inscrever equipe
                  </Button>
                )}
              </DialogFooter>
            </>
          ) : null}
        </DialogContent>
      </Dialog>
    </div>
  );
}
