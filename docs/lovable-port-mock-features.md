# Features portadas do Lovable com mock (footballer-ui)

Documento de referência para substituir dados/fluxos mock por integração real com a API.

**Data:** 2026-07-03  
**Origem:** `footballer-ui-lovable` → `footballer-ui`  
**Excluído:** RoleSwitcher (decisão de produto)

---

## Resumo

| Feature | Rota / tela | Status | O que falta integrar |
|---------|-------------|--------|----------------------|
| Gerador de Mídia | `/media-studio` | UI mock | Geração real de cards + galeria |
| Identidade visual do time | `/team` (coach) | localStorage | API de branding do clube |
| Poster pré-partida | `/team` (coach) | Canvas funcional | Partidas reais + branding remoto |
| Editar time | `/team` (coach) | state local | `PATCH` time/coach team |
| Avaliações do elenco | `/team` (coach) | médias mock | API de histórico de avaliações |
| Partidas recentes (time) | `/team` (coach) | mock estático | API de histórico do time |
| Próximas partidas (time) | `/team` (coach) | mock estático | API de agenda do time |
| Recrutar jogadores | `/team` (coach) | busca real, convite mock | `createCoachTeamInvitation` |
| Classificação | `/tournaments/:id` | **API** `GET /tournaments/:id/standings` | Desempate avançado (jogos entre si) se necessário |
| Formato do torneio | Criar campeonato | **API** `POST /tournaments` (`type`, `leagueFormat`) | Mata-mata e ida-e-volta (UI desabilitada) |
| Anotações na avaliação | `/evaluations/:id` | draft em memória | Payload de submit + persistência |

---

## 1. Gerador de Mídia

**Arquivos:** `src/modules/media-studio/pages/MediaStudioPage.tsx`, rota em `App.tsx`, sidebar jogador.

**Comportamento atual:** Grid de 6 templates. Clique exibe toast “Preview em breve”. Botão “Minhas mídias” desabilitado.

**Substituir por:**
- Serviço de geração de imagem (similar a `match-share-image.service.ts` ou templates dedicados).
- Endpoint ou storage para histórico de mídias geradas.
- Ligar cada template a dados reais (última partida, MVP, stats da temporada).

---

## 2. Identidade visual do time (Team Branding)

**Arquivos:**
- `src/modules/team/context/team-branding-context.tsx`
- `src/modules/team/components/TeamBrandingSettings.tsx`
- Provider em `src/main.tsx`

**Comportamento atual:** Cores primary/secondary/accent em `localStorage` (`footballer.teamBranding`).

**Substituir por:**
- Campos de branding no modelo de time no backend.
- Persistir por `teamId`, não por nome do time.
- Sincronizar com perfil público do time.

---

## 3. Poster pré-partida

**Arquivos:**
- `src/modules/team/services/pre-match-poster.service.ts`
- `src/modules/team/components/MatchPosterModal.tsx`

**Comportamento atual:** Geração canvas funcional (Feed 4:5 e Story 9:16) usando branding local. Lista de próximas partidas vem de mock.

**Substituir por:**
- Endpoint de partidas agendadas do time do coach.
- Branding dos dois times via API (ou presets oficiais).
- Horário/local reais da partida.

**Mock relacionado:** `src/modules/team/data/team-page-mock-data.ts` → `MOCK_TEAM_UPCOMING_MATCHES`.

---

## 4. Editar informações do time

**Arquivo:** `src/modules/team/components/EditTeamDialog.tsx`

**Comportamento atual:** Alterações ficam em `teamInfo` (state React). Não persistem após reload.

**Substituir por:**
- Endpoint de atualização do time (nome, cidade, estado, about).
- Refetch de `useTeamPageData` após salvar.

---

## 5. Avaliações do elenco (CoachPlayerEvaluations)

**Arquivo:** `src/modules/team/components/CoachTeamExtras.tsx`

**Comportamento atual:** Médias e número de sessões calculados deterministicamente a partir do `player.id` (mock).

**Substituir por:**
- API agregando avaliações pós-partida por jogador do elenco.
- Exibir dados reais de sessões e média por critério.

---

## 6. Partidas recentes do time

**Arquivo:** `src/modules/team/data/team-page-mock-data.ts` → `MOCK_TEAM_RECENT_MATCHES`

**Comportamento atual:** Lista estática exibida em `TeamRecentMatches`.

**Substituir por:**
- Histórico de partidas do time (coach view), com placar e nota quando aplicável.

---

## 7. Recrutar jogadores

**Arquivo:** `src/modules/team/components/CoachTeamExtras.tsx` → `RecruitPlayers`

**Comportamento atual:**
- Busca: **real** (`GET /players/profiles/search`).
- Convite: toast/FeedbackBox mock (“integração pendente”).

**Substituir por:**
- Chamar `createCoachTeamInvitation` (já usado em `PublicPlayerProfileActions`).
- Tratar erros de convite duplicado / jogador já no time.

---

## 8. Classificação na gestão do torneio

**Arquivos:** `src/modules/organizer/components/StandingsTable.tsx`, `src/modules/tournament-hub/services/tournament-hub.service.ts`  
**Tela:** `TournamentDetailsPage` — aba “Classificação”; Hub público — seção de classificação.

**Status (jul/2026):** Integrado com `GET /tournaments/:id/standings`. Tabela ordenada no backend (pontos, saldo, gols, cartões). `StandingsTable` ainda tem fallback client-side se a API não retornar dados.

**Pendente:** regras de desempate avançadas para formatos futuros (knockout, etc.).

---

## 9. Formato do torneio (League / Knockout)

**Arquivos:**
- `src/modules/organizer/components/CreateTournamentDialog.tsx`
- Badge em `TournamentDetailsPage`

**Status (jul/2026):** Formato enviado no `POST /tournaments` como `type` (`LEAGUE` | `KNOCKOUT`) e `leagueFormat` (`SINGLE_LEG` | `DOUBLE_LEG`). Pontos corridos + turno único habilitados; mata-mata e ida-e-volta desabilitados na UI (“Em breve”).

**Legado (pode remover):** `src/modules/organizer/services/tournament-format.mock.ts` — não importado em lugar nenhum; substituído pela API.

---

## 10. Anotações na avaliação pós-partida

**Arquivos:**
- `src/modules/evaluation/components/PlayerEvaluationRow.tsx`
- `src/modules/evaluation/services/evaluation.service.ts` (draft)
- `src/modules/evaluation/types/evaluation.types.ts`

**Comportamento atual:** Coluna “Notas” com modal. Texto salvo no draft em memória (`playerNotes`) junto com ratings. **Não** enviado no submit (`mapPlayersToSubmitPayload`).

**Substituir por:**
- Campo `notes` no payload de submit da avaliação.
- Leitura de notas salvas ao carregar avaliação existente.
- Persistência no backend (e exibição read-only após envio).

---

## Chaves de localStorage usadas

| Chave | Uso |
|-------|-----|
| `footballer.teamBranding` | Cores customizadas por nome do time |

> ~~`footballer.tournamentFormat.mock`~~ — obsoleto; formato vem da API.

---

## Arquivos novos (referência rápida)

```
src/modules/media-studio/pages/MediaStudioPage.tsx
src/modules/team/context/team-branding-context.tsx
src/modules/team/components/TeamBrandingSettings.tsx
src/modules/team/components/EditTeamDialog.tsx
src/modules/team/components/MatchPosterModal.tsx
src/modules/team/components/CoachTeamExtras.tsx
src/modules/team/services/pre-match-poster.service.ts
src/modules/team/data/team-page-mock-data.ts
src/modules/organizer/components/StandingsTable.tsx
```

> `tournament-format.mock.ts` — legado, seguro remover.

---

## Próximos passos sugeridos (ordem)

1. **Recrutar jogadores** — reutilizar API de convite existente (quick win).
2. **Editar time** — endpoint de update do clube.
3. ~~**Formato + classificação** — backend de torneio.~~ ✅ (liga / turno único)
4. **Avaliações do elenco + anotações** — estender API de evaluation.
5. **Partidas upcoming/recentes do time** — endpoints de agenda/histórico.
6. **Branding + posters** — persistência remota de cores.
7. **Gerador de Mídia** — templates e galeria.
