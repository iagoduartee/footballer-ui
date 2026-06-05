# Contrato: Discover → `GET /search`

## Requisição do frontend

A página `/discover` chama sempre `GET /search` com `q` presente na query string:

- **Load inicial (filtros zerados):** `GET /search?q=`
- **Com busca:** `GET /search?q=joao`
- **Com filtros:** `GET /search?q=&position=FIXO&minRating=6.5` (etc.)

Filtros de jogador enviados apenas quando o usuário os ajusta na UI (`position`, `minRating`, `minGoals`, `minAssists`, `maxAge`, `city`, `state`, `isAvailableForOffers`, `onlyWithAchievements`, `sort`).

## Requisito do backend

Para suportar o load inicial do Discover, o backend **deve aceitar** `q` vazio (ou ausente após trim) **sem** exigir outro filtro de jogador.

| Cenário | Comportamento esperado |
|---------|------------------------|
| `GET /search?q=` (sem filtros) | **200** — listagem default de jogadores (ex.: top 50, ordenação `rating_desc` no servidor) |
| `GET /search?q=termo` | **200** — busca global (players, teams, coaches, tournaments) |
| `GET /search?q=&position=FIXO` | **200** — jogadores filtrados |

### Erro atual (a corrigir no backend)

```text
400: Either q or at least one player filter is required
```

A validação trata `q=""` como inválido. Ajustar para que `q` vazio dispare a listagem browse de jogadores, não um 400.

## Frontend: flag de browse

Em `src/modules/discover/utils/discover-search-criteria.ts`:

- `DISCOVER_ALLOWS_EMPTY_Q_BROWSE = true` — load inicial e abas sem termo disparam `GET /search?q=` (browse).
- `DISCOVER_ALLOWS_EMPTY_Q_BROWSE = false` — desativa browse; Discover fica idle até `q` ou filtro de jogador.
