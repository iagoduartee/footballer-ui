# Capacidades da plataforma (estado atual)

> Apenas funcionalidades integradas com a API. Atualizado em: julho de 2026.  
> Para comparar com o escopo do MVP — não substitui a spec de produto.

## Conta (todos os papéis com onboarding)

- Registar conta
- Iniciar sessão
- Completar onboarding como jogador (perfil inicial)
- Completar onboarding como técnico (perfil inicial)
- Completar onboarding como organizador (perfil inicial)
- Manter sessão e ser redirecionado conforme papel (login → onboarding ou dashboard)

Onboarding disponível apenas para jogador, técnico e organizador (não há fluxo para o papel `team`).

---

## Jogador (player)

### Dashboard (`/`)

- Ver resumo: posição, clube atual, forma recente (vitórias/empates/derrotas)
- Ver médias e totais: gols, assistências, partidas, nota
- Ver até 6 partidas recentes (lista da API)
- Ver gráfico de evolução da nota nas partidas recentes
- Ver preview de convites pendentes (somente visualização)

### Perfil (`/profile`)

- Ver dados pessoais (nome, username, posição, cidade/estado, idade)
- Ver disponibilidade para propostas
- Ver estatísticas agregadas e clube/treinador atuais
- Ver totais de conquistas (`achievementTotals`: MVP, vitórias, etc.)
- Ver biografia
- Ver histórico completo de partidas (lista da API)

### Perfil público de jogador (`/players/:playerId`)

- Ver perfil de outro jogador (mesmo contrato de `/players/me/profile` via `GET /players/profiles/:playerId/public`)
- Ver totais de conquistas do jogador (`achievementTotals`)
- Acesso a partir da busca global; jogador logado no próprio id é redirecionado para `/profile`
- **Técnico do time do jogador:** ver médias das próprias avaliações por critério (`coachEvaluationAverages`: tática, físico, técnico, trabalho em equipe, média geral e contagem de partidas), em estrelas e nota 0–5

### Convites (`/invitations`)

- Listar convites recebidos (pendentes / aceitos / recusados)
- Aceitar convite de time
- Recusar convite de time

### Meu Time

- Ver clube, técnico, dono e elenco — ver seção [Meu Time](#meu-time-funcionalidade--jogador-e-técnico)

---

## Técnico (coach)

### Dashboard (`/`)

- Ver resumo do técnico, clube e convites pendentes do time
- Ver avaliações de partida (pendentes e concluídas)
- Criar clube (quando ainda não possui time)
- Buscar jogadores por nome e enviar convite ao time
- Abrir fluxo de avaliação de partida a partir da lista

### Campeonatos (`/championships`)

- Buscar e filtrar campeonatos (nome, cidade, estado)
- Ver detalhes do campeonato
- Inscrever o time em um campeonato
- Acompanhar minhas inscrições (pendente / aprovado / rejeitado)

### Avaliação de partida (`/evaluations/:evaluationId`)

- Carregar partida, elenco e critérios de avaliação
- Preencher notas por jogador (tática, técnica, físico, trabalho em equipe)
- Submeter avaliação completa
- Consultar avaliação já enviada (somente leitura)

### Perfil público de jogador (`/players/:playerId`)

- Ver perfil de jogador do próprio time com médias das avaliações que o técnico deu ao longo das partidas (campo `coachEvaluationAverages` no perfil público)

### Convites enviados (`/invitations`)

- Listar convites enviados por status (pendente / aceito / recusado)

### Meu Time

- Ver clube, elenco e informações do time — ver seção [Meu Time](#meu-time-funcionalidade--jogador-e-técnico)

---

## Meu Time (funcionalidade — jogador e técnico)

Rota: `/team`

### Jogador

- Ver nome e local do clube
- Ver técnico, dono do clube e elenco

### Técnico

- Ver clube (nome, local, descrição)
- Ver técnico e elenco

A criação de clube é feita pelo técnico no dashboard (listado em Técnico).

---

## Organizador (organization)

### Dashboard (`/`)

- Ver nome do organizador
- Ver torneio ativo, descrição, local e status
- Ver partidas próximas e recentes do torneio ativo
- Agendar nova partida
- Ver lista resumida de torneios

### Campeonatos (`/tournaments`, `/tournaments/:id`)

- Listar campeonatos
- Criar campeonato (nome, descrição, local, datas, **tipo** pontos corridos/mata-mata, **formato** turno único/ida-e-volta)
- Ver detalhe do campeonato: dados, equipes participantes, partidas e badges de tipo/formato
- Listar inscrições de equipes
- Aprovar / rejeitar inscrição de equipe
- **Iniciar campeonato** — valida equipes aprovadas; em liga, gera rodadas e confrontos automaticamente
- **Encerrar campeonato** — campeão automático (liga) ou manual (mata-mata); seleção de craque; prêmios de artilheiro e garçom automáticos
- **Cancelar campeonato**
- Ver **classificação** (aba no detalhe) via `GET /tournaments/:id/standings`
- Agendar fixtures gerados (data e local) ou criar partida manual (mata-mata)
- Cancelar partida
- Acessar **Hub público** do campeonato (`/tournaments/:id/hub`)

### Partida do organizador (`/tournaments/:id/matches/:matchId`)

- Carregar contexto da partida e elencos das duas equipes
- Registrar placar, estatísticas por jogador e MVP
- Finalizar partida

### Perfil (`/profile`)

- Ver nome do organizador
- Ver contagens de torneios: total, ativos e finalizados

---

## Fora do escopo atual (referência rápida)

Itens presentes na UI ou planejados, mas **sem** integração real com a API (ou sem persistência):

- Detalhe de partida compartilhado (`/matches/:matchId`) — integrado via `GET /matches/:id/detail`, incluindo destaques do jogador em `myPlayer.achievements`
- Perfil do técnico — placeholder
- Papel de usuário `team` — dashboard e perfil placeholder, sem fluxos com API
- Editar perfil (qualquer papel)
- Sair do time (confirmação local, sem chamada à API)
- Remover jogador do elenco (técnico) — desativado no cliente
- Cancelar ou revogar convite enviado (técnico)
- Badge de convites pendentes na sidebar — contagem mock
- Rascunho local de avaliação (técnico) e de estatísticas (organizador) antes de submeter/finalizar
- Editar campeonato (organizador)
- Contagem de partidas na listagem de campeonatos e campos extras no perfil do organizador (cargo, organização, about, total de partidas) — mock ou placeholder
- Links do histórico de partidas do jogador para detalhe — integrado com API de detalhe

---

## Visão por papel

```mermaid
flowchart LR
  subgraph auth [Conta]
    Login[Login/Register]
    Onboard[Onboarding por papel]
  end
  subgraph player [Jogador]
    PHome[Dashboard]
    PProf[Perfil leitura]
    PInv[Convites aceitar/recusar]
    PTeam[Meu Time ver]
  end
  subgraph coach [Tecnico]
    CHome[Dashboard + clube + convites]
    CChamp[Campeonatos inscricao]
    CEval[Avaliacao partida]
    CTeam[Meu Time ver]
  end
  subgraph org [Organizador]
    OHome[Dashboard]
    OTour[Torneios]
    OMatch[Agendar e finalizar partida]
  end
  Login --> Onboard
  Onboard --> player
  Onboard --> coach
  Onboard --> org
```
