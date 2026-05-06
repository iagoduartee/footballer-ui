# Dependências entre camadas e módulos

Este documento alinha o repositório com a arquitetura em [`.cursor/rules/react-architecture-full.mdc`](../.cursor/rules/react-architecture-full.mdc) e com a migração para `src/core/`, `src/shared/` e `src/modules/`.

## Naming: `modules` vs `features`

**Decisão:** usar a pasta **`src/modules/`** para código organizado por domínio ou capacidade de produto (convites, equipa, dashboard, perfil). O termo “feature” no código e em PRs pode continuar a ser usado em linguagem natural; o path canónico é **`modules/<nome>/`**.

## Grafo de dependências permitido

| Origem | Pode importar |
|--------|----------------|
| **`core/`** (`api`, `auth`) | Apenas bibliotecas externas e tipos locais. Não importa `modules/`, `shared/` com UI de produto, nem layouts. |
| **`shared/`** | `core/` apenas se necessário para utilitários transversais (evitar acoplamento; preferir injeção/context em `core`). Na prática, `shared` não importa `modules/`. |
| **`modules/<x>/`** | `core/`, `shared/`, e **outros módulos** apenas quando a dependência estiver explícita neste documento (ver abaixo). |
| **`layouts/`**, **`pages/`** (composição), **`App.tsx`** | `core/`, `shared/`, `modules/`. |

### Dependências entre módulos (explícitas)

Composições como o dashboard do jogador precisam de dados de convites, equipa e casa. Em vez de proibir qualquer import entre módulos:

- **`dashboard`** pode importar **`invitation`**, **`team`**, **`profile`** (hooks, tipos, componentes públicos do módulo).
- **`invitation`**, **`team`**, **`profile`** **não** devem importar **`dashboard`**.
- **`team`** e **`invitation`** não se importam mutuamente salvo regra de produto documentada.

Ajuste este grafo quando surgirem novos módulos (por exemplo `match`): prefira dependências **unidireccionais** e documentadas a ciclos.

## `api` vs `services` nos módulos

- **`core/api`**: cliente HTTP, erros, contexto de pedido.
- **`modules/<x>/services/`** (ou `api/`): camada de acesso remoto e mapeamento DTO → modelo do módulo. Se o ficheiro for sobretudo chamadas HTTP, pode renomear-se para `*.client.ts` ou viver em `api/` no futuro; não é obrigatório renomear num único passo.

## Tipos partilhados

Tipos usados por vários módulos (posição, estado de convite, partida) vivem em **`src/shared/types/`** até existir um módulo dono claro do conceito.
