# Ambiente do site em contêiner

> Decidido na rodada 5 de questionamento (03/12/2026). Story 1497 (Base técnica) no Azure DevOps.
> Contexto: [paradigma-e-transicao.md](./paradigma-e-transicao.md).

O site e o banco rodam em contêineres, iguais para quem desenvolve. O **contêiner é o ambiente de desenvolvimento e de teste de produção local**; a **produção continua na Vercel** (decisão Q18), que constrói e isola cada versão por conta própria. Se um dia a produção for para contêiner, a imagem de produção (`runner`) já está pronta.

## O que existe

| Arquivo | Para quê |
|---|---|
| `Dockerfile` | Imagem em estágios: `deps` (instala as dependências no Linux), `dev` (servidor de desenvolvimento), `builder` (build de produção) e `runner` (servidor de produção *standalone*, sem root) |
| `compose.yaml` | Serviços `db` (Postgres 17.12), `web` (desenvolvimento, porta 3000) e `web-prod` (produção, porta 3001, só no perfil `prod`) |
| `.dockerignore` | Deixa fora da imagem o que não é código do site (node_modules, .next, .git, docs, skills) |
| `.gitattributes` | Força quebra de linha LF em scripts, Dockerfile e compose |
| `.env.example` | Modelo do `.env` local (senha do Postgres local) |

Versões fixadas: `node:24.15.0-bookworm-slim` (a mesma Node 24 LTS do Windows) e `postgres:17.12-bookworm` (a série do Neon).

## Como usar

Na primeira vez, ligue a máquina do Podman (ela fica parada depois que o Windows reinicia):

```bash
podman machine start
```

Subir o site em desenvolvimento e o banco:

```bash
podman compose up --build
```

O site abre em http://localhost:3000. O banco fica em `localhost:5432` (usuário `isq`, banco `isq_site`, senha do `.env` ou `isq_local`).

Testar o build de produção localmente (porta 3001):

```bash
podman compose --profile prod up --build web-prod
```

Depois de mudar dependências (`package.json`), reinstale dentro do contêiner, porque o `node_modules` do Linux fica num volume próprio:

```bash
podman compose run --rm web npm ci
```

Parar tudo (os dados do banco continuam no volume `db-data`):

```bash
podman compose down
```

Apagar também os volumes (banco, `node_modules` e cache do Next.js do contêiner):

```bash
podman compose down -v
```

O mesmo `compose.yaml` funciona com `docker compose` no Docker Desktop.

## Por que assim

- **Código montado do Windows, com verificação por intervalo** (`WATCHPACK_POLLING=1000`, webpack): o Windows não avisa a VM do Podman quando um arquivo muda (o mesmo motivo do Traefik com rotas antigas nos isq-apps), e por isso o Turbopack não serve dentro do contêiner. Se a recarga ficar lenta demais, a alternativa é mover o repositório para dentro do sistema de arquivos do WSL (decisão Q33). Números em "Medições".
- **`node_modules` e `.next` em volumes do contêiner**: dependências como o `sharp` e o compilador do Next.js têm binários diferentes no Windows e no Linux. O `node_modules` do Windows continua existindo para o VS Code.
- **Build *standalone* só na imagem**: a variável `NEXT_OUTPUT=standalone` existe apenas no estágio `builder`; o `next.config.ts` só ativa o modo *standalone* com ela, então a Vercel não é afetada.
- **LF forçado**: com `core.autocrlf=true`, um script salvo no Windows ganha CRLF e derruba o contêiner na inicialização.

## Medições (03/12/2026, Podman 5.6.2 sobre WSL, podman-compose 1.5.0)

| O que | Resultado |
|---|---|
| Build da imagem de desenvolvimento | 88 s (primeira vez) |
| Build da imagem de produção | 131 s; imagem final de **317 MB** (a de desenvolvimento tem 997 MB) |
| Ordem de subida | O `web` só começa depois de o `db` ficar *healthy* (o podman-compose respeita a condição) |
| Desenvolvimento | `/` e `/en` com status 200; primeira compilação da home em 9 a 20 s, depois 0,3 a 0,5 s |
| Produção (perfil `prod`) | Pronto em 66 ms; `/`, `/en` e `/es` com 200 em 0,03 a 0,12 s; estáticos com 200; processo como `nextjs` (uid 1001), sem root |
| Banco | PostgreSQL 17.12 aceitando conexões |
| Build comum no Windows (caminho da Vercel) | Compila e **não** gera `.next/standalone` |

**Recarga automática** (tempo entre salvar um texto no Windows e ele aparecer na página; 3 a 4 rodadas cada):

| Configuração | Tempo |
|---|---|
| Contêiner + **Turbopack** | **Não percebe a mudança** (60 s sem aparecer): o Turbopack depende de eventos de arquivo, que não atravessam a montagem do Windows para a VM, e o `WATCHPACK_POLLING` só vale para o webpack |
| Contêiner + webpack, `WATCHPACK_POLLING=true` | 3,5 a 11,6 s |
| Contêiner + webpack, `WATCHPACK_POLLING=1000` (adotado) | **3 a 5 s** depois do aquecimento |
| Referência: Next.js direto no Windows com Turbopack | 1,0 a 1,2 s |

Custo da verificação por intervalo: o contêiner do site fica em **~14% de CPU em repouso** e ~1,1 GB de memória (o banco, ~0,5% e 21 MB).

**Consequências:**
- O script `dev:container` usa o **webpack**. No Next.js 16 o Turbopack é o padrão do `next dev`, por isso o script passou a ter `--webpack` na migração (task 1498).
- O repositório **não** vai para o sistema de arquivos do WSL (decisão Q37, 03/12/2026).

### Depois da migração para o Next.js 16.5 (task 1498, 03/12/2026)

| O que | Next.js 15.5 | Next.js 16.5 |
|---|---|---|
| Recarga após editar no Windows | 3 a 5 s | **0,9 a 1,3 s** (a primeira, 10,7 s) |
| Primeira compilação da home | 9 a 20 s | 31 s |
| Requisição aquecida | 0,3 a 0,5 s | 0,7 a 1,2 s |
| CPU / memória do contêiner do site | ~14% em repouso / ~1,1 GB | 21 a 41% logo após compilar / ~2 GB |
| Rotas | `/`, `/en`, `/es` 200 | `/`, `/en`, `/es` 200; `/pt` → 307 para `/` (proxy); página inexistente → 404 |
| Build da imagem de produção | 131 s, 317 MB (webpack) | **67 s, 284 MB** (o `next build` agora usa o Turbopack) |
| Produção (perfil `prod`) | pronta em 66 ms; rotas em 0,03 a 0,12 s | pronta na hora; rotas em 0,04 a 0,19 s; proxy e 404 ok; sem root |
