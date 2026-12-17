import { useEffect, useMemo, useState } from "react";
import { Search, Send, UserPlus } from "lucide-react";
import { Button } from "@/shared/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/shared/components/ui/dialog";
import { Textarea } from "@/shared/components/ui/textarea";
import { PlayerSearchResults } from "@/components/PlayerSearchResults";
import {
  searchPlayerProfiles,
  type PlayerProfileSearchApiItem,
} from "@/modules/discover/services/discover-player-search.service";

type RecruitPlayersProps = {
  readonly excludePlayerIds: readonly string[];
  readonly onInvite: (player: PlayerProfileSearchApiItem, message: string) => Promise<void>;
};

export function RecruitPlayers({ excludePlayerIds, onInvite }: RecruitPlayersProps) {
  const [query, setQuery] = useState("");
  const [focused, setFocused] = useState(false);
  const [results, setResults] = useState<PlayerProfileSearchApiItem[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [invited, setInvited] = useState<Set<string>>(new Set());
  const [draftPlayer, setDraftPlayer] = useState<PlayerProfileSearchApiItem | null>(null);
  const [inviteMessage, setInviteMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const excluded = useMemo(() => new Set(excludePlayerIds), [excludePlayerIds]);

  useEffect(() => {
    const trimmed = query.trim();
    if (trimmed.length < 2) {
      setResults([]);
      setErrorMessage(null);
      return;
    }

    const controller = new AbortController();
    const timer = window.setTimeout(() => {
      setIsLoading(true);
      setErrorMessage(null);
      void searchPlayerProfiles(trimmed, controller.signal)
        .then((items) => {
          setResults(items.filter((item) => !excluded.has(item.player.id)));
        })
        .catch((error: unknown) => {
          if (controller.signal.aborted) return;
          setResults([]);
          setErrorMessage(
            error instanceof Error ? error.message : "Não foi possível buscar jogadores.",
          );
        })
        .finally(() => {
          if (!controller.signal.aborted) setIsLoading(false);
        });
    }, 300);

    return () => {
      controller.abort();
      window.clearTimeout(timer);
    };
  }, [query, excluded]);

  const openInvite = (player: PlayerProfileSearchApiItem) => {
    if (invited.has(player.player.id) || isSubmitting) return;
    setSubmitError(null);
    setInviteMessage("");
    setDraftPlayer(player);
  };

  const handleSendInvite = async () => {
    if (!draftPlayer) return;
    setIsSubmitting(true);
    setSubmitError(null);
    try {
      await onInvite(draftPlayer, inviteMessage.trim());
      setInvited((current) => new Set(current).add(draftPlayer.player.id));
      setDraftPlayer(null);
      setInviteMessage("");
    } catch (error) {
      setSubmitError(
        error instanceof Error ? error.message : "Não foi possível enviar o convite.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const visibleResults = query.trim() ? results : [];

  return (
    <section className="overflow-hidden rounded-xl border border-border bg-card">
      <header className="flex items-center justify-between gap-3 border-b border-border bg-muted/30 px-4 py-2.5">
        <div className="flex items-center gap-2">
          <UserPlus className="h-4 w-4 text-primary" aria-hidden />
          <h3 className="font-display text-sm font-semibold uppercase tracking-wider">
            Recrutar jogadores
          </h3>
        </div>
      </header>

      <div className="space-y-3 p-4">
        <div className="relative min-w-[220px]">
          <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setFocused(true);
            }}
            onFocus={() => setFocused(true)}
            onBlur={() => window.setTimeout(() => setFocused(false), 150)}
            placeholder="Buscar atletas por nome..."
            autoComplete="off"
            className="h-9 w-full rounded-md border border-border bg-background pl-8 pr-3 text-sm placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
          />
          {focused ? (
            <PlayerSearchResults
              query={query}
              results={visibleResults}
              isLoading={isLoading}
              errorMessage={errorMessage}
              onSelect={(player) => {
                openInvite(player);
                setFocused(false);
              }}
            />
          ) : null}
        </div>

        {!query.trim() ? (
          <p className="rounded-md border border-dashed border-border bg-background/40 p-4 text-center text-xs text-muted-foreground">
            Digite pelo menos 2 caracteres para buscar jogadores disponíveis.
          </p>
        ) : null}

        {query.trim().length >= 2 && !isLoading && visibleResults.length > 0 ? (
          <ul className="divide-y divide-border rounded-md border border-border">
            {visibleResults.slice(0, 5).map((player) => {
              const sent = invited.has(player.player.id);
              return (
                <li
                  key={player.player.id}
                  className="flex items-center gap-3 px-3 py-2.5 transition-colors hover:bg-accent/40"
                >
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent text-[11px] font-semibold">
                    {player.player.user.name
                      .split(" ")
                      .map((part) => part[0])
                      .slice(0, 2)
                      .join("")}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium">{player.player.user.name}</p>
                    <p className="mt-0.5 text-[11px] text-muted-foreground">
                      {player.team?.name ?? "Sem clube"}
                    </p>
                  </div>
                  <Button
                    size="sm"
                    variant={sent ? "outline" : "default"}
                    disabled={sent}
                    onClick={() => openInvite(player)}
                    className="h-8 text-xs"
                  >
                    <Send className="mr-1 h-3 w-3" aria-hidden />
                    {sent ? "Convidado" : "Convidar"}
                  </Button>
                </li>
              );
            })}
          </ul>
        ) : null}
      </div>

      <Dialog
        open={draftPlayer !== null}
        onOpenChange={(open) => {
          if (isSubmitting) return;
          if (!open) {
            setDraftPlayer(null);
            setSubmitError(null);
          }
        }}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              Convidar {draftPlayer?.player.user.name ?? "jogador"}
            </DialogTitle>
            <DialogDescription>
              Envie uma mensagem personalizada para convidar este jogador ao seu clube.
            </DialogDescription>
          </DialogHeader>
          <Textarea
            value={inviteMessage}
            onChange={(event) => setInviteMessage(event.target.value)}
            placeholder="Escreva sua mensagem de convite..."
            rows={4}
            maxLength={2000}
            disabled={isSubmitting}
          />
          {submitError ? <p className="text-sm text-destructive">{submitError}</p> : null}
          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => setDraftPlayer(null)}
              disabled={isSubmitting}
            >
              Cancelar
            </Button>
            <Button type="button" onClick={() => void handleSendInvite()} disabled={isSubmitting}>
              {isSubmitting ? "Enviando..." : "Enviar convite"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </section>
  );
}
