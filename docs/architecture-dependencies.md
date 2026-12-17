# Dependências entre camadas e módulos

Este documento alinha o repositório com a arquitetura em [`.cursor/rules/react-architecture-full.mdc`](../.cursor/rules/react-architecture-full.mdc) e com a migração para `src/core/`, `src/shared/` e `src/modules/`.

## Naming: `modules` vs `features`

**Decisão:** usar a pasta **`src/modules/`** para código organizado por domínio ou capacidade de produto (convites, equipa, dashboard, perfil). O termo “feature” no código e em PRs pode continuar a ser usado em linguagem natural; o path canónico é **`modules/<nome>/`**.

## Grafo de dependências permitido

| Origem | Pode importar |
|--------|----------------|
| **`core/`** (`api`, `auth`, `query`) | Apenas bibliotecas externas e tipos locais. Não importa `modules/`, `shared/` com UI de produto, nem layouts. |
| **`shared/`** | `core/` apenas se necessário para utilitários transversais (evitar acoplamento; preferir injeção/context em `core`). Na prática, `shared` não importa `modules/`. |
| **`modules/<x>/`** | `core/`, `shared/`, e **outros módulos** apenas quando a dependência estiver explícita neste documento (ver abaixo). |
| **`layouts/`**, **`pages/`** (composição), **`App.tsx`** | `core/`, `shared/`, `modules/`. |

### Dependências entre módulos (explícitas)

Composições como o dashboard do jogador precisam de dados de convites, equipa e casa. Em vez de proibir qualquer import entre módulos:

- **`dashboard`** pode importar **`invitation`**, **`team`**, **`profile`**, **`organizer`**, **`evaluation`** (lista e ficha de avaliações do técnico, mais tipos de listagem; navegação via URL, sem acoplamento inverso).
- **`match`** é autónomo para leitura de detalhe de partida: pode importar **`organizer`** apenas para dados mock partilhados (ex.: elencos em `match-rosters.ts`). **`dashboard`** e **`profile`** ligam-se a **`match`** apenas via URL (`/matches/:matchId`), sem import directo do módulo. Catálogo de achievements partilhado em **`shared/constants/player-achievement-catalog.ts`** e **`shared/types/player-achievement.types.ts`** (usado por `match` e `profile`).
- **`evaluation`** é autónomo: não importa **`dashboard`** nem outros módulos de produto (usa `core/`, `shared/` e componentes globais como `PositionBadge`).
- **`coach`** pode importar **`team`** para contextualizar ações do técnico (ex.: nome da equipa na descoberta de campeonatos).
- **`profile`** pode importar **`organizer`** para renderizar a experiência de perfil do papel `organization`/Organizer.
- **`invitation`**, **`team`**, **`profile`** **não** devem importar **`dashboard`**.
- **`team`** e **`invitation`** não se importam mutuamente salvo regra de produto documentada.
- **`global-search`** importa `core/` (api, query), `shared/` e componentes globais (`PositionBadge`, `RatingBadge` em `src/components/`). Reutiliza enums de filtro de jogador de **`discover/types/discover-players.api.types`**. Expõe `GET /search` em `modules/global-search/services/` (barra do header e filtros de jogador). Server state via TanStack Query em `modules/global-search/queries/`. Navegação para perfis públicos via URL (`/players/:playerId`) e para pesquisa avançada via URL (`/discover`).
- **`discover`** importa `core/`, `shared/`, componentes globais e **`global-search`** (util/tipos de `GET /search`). Contrato browse com `q` vazio: [discover-search-api-contract.md](./discover-search-api-contract.md). Expõe `GET /players/profiles/search` em `modules/discover/services/` para busca rápida de perfis. Rota `/discover` (scouting com filtros). **`dashboard`** (coach) e **`components/PlayerSearchResults`** podem importar `discover/services` para a mesma API de busca de jogadores.
- **`feed`** importa `core/` (api, query), `shared/` (catálogo de achievements para cards) e componentes globais. Expõe `GET /feed` em `modules/feed/services/`. Rota `/feed` (timeline social com infinite scroll). Não importa **`discover`** nem **`dashboard`**; navegação para perfis via URL (`/players/:playerId`).
- **`profile`** expõe perfil próprio (`/profile`) e perfil público de jogador (`/players/:playerId` via `GET /players/profiles/:playerId/public`); queries em `modules/profile/queries/`.
- **`layouts`** (ex.: `AppLayout`) pode importar **`global-search`** para a barra de busca do header.

Ajuste este grafo quando surgirem novos módulos (por exemplo `match`): prefira dependências **unidireccionais** e documentadas a ciclos.

## `api` vs `services` nos módulos

- **`core/api`**: cliente HTTP, erros, contexto de pedido.
- **`core/query`**: `QueryClient`, `QueryProvider` e helpers transversais (ex.: limpar cache no logout). Não contém query keys nem hooks de domínio.
- **`modules/<x>/services/`** (ou `api/`): camada de acesso remoto e mapeamento DTO → modelo do módulo. Se o ficheiro for sobretudo chamadas HTTP, pode renomear-se para `*.client.ts` ou viver em `api/` no futuro; não é obrigatório renomear num único passo.

## Server state (TanStack Query)

- Dados vindos da API e partilhados entre rotas/abas usam **TanStack Query** (`@tanstack/react-query`).
- **`modules/<x>/queries/`**: query keys, hooks `useQuery` / `useMutation` e helpers de cache do módulo.
- Hooks em **`modules/<x>/hooks/`** podem ser wrappers finos que expõem a API estável para componentes.
- Não usar Redux nem store global manual só para cache de respostas HTTP; reservar estado global a auth, sessão e UI de cliente.
- Piloto atual: módulo **`organizer`** (home, listagem de torneios, perfil composto, detalhe com mock de partidas).

## Tipos partilhados

Tipos usados por vários módulos (posição, estado de convite, partida) vivem em **`src/shared/types/`** até existir um módulo dono claro do conceito.
