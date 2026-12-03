# Arquitetura de informação e jornada — site novo ISQ Brasil

> Data: 26/11/2026, atualizado em 03/12/2026. Status: **rodadas 1 a 3 decididas** (estrutura, home, blog, CMS, nuvem, linhas e setores); falta o modelo de conteúdo (rodada 4) e o Figma.
> Contexto: [paradigma-e-transicao.md](./paradigma-e-transicao.md) · [estudo-mapas.md](./estudo-mapas.md).

**Objetivo:** que os serviços e as soluções do ISQ fiquem **à mostra** e com **acesso fácil**, comparando como os sites de referência organizam suas páginas e escolhendo a melhor jornada para o contexto do ISQ Brasil.

---

## 1. Método

Para cada site, um rastreador educado (uma requisição por vez, pausa de 1,5 a 5 s, respeitando `robots.txt`) leu:

- o **sitemap** (quantas páginas existem e quão profundas são as URLs);
- a **home**, separando os links do cabeçalho (menu), do corpo e do rodapé;
- todas as páginas a **um clique** da home — o que basta para saber tudo o que está a **dois cliques**;
- o **status HTTP** e o **H1** de cada página lida.

Foram 351 requisições no total, em 26/11/2026. No isqbrasil.com.br, para não repetir o bloqueio por IP visto em 25/11, lemos só 8 páginas (com 5 s de pausa) e reaproveitamos o levantamento da story 1023 (352 URLs). A Hollyland ficou de fora: é uma página única de produto, sem árvore de navegação.

**Limites:** medimos a estrutura dos links, não o desenho visual nem o comportamento de *hover*; "cliques" conta navegações (abrir o megamenu não conta como clique).

## 2. Comparação

| Site | Páginas (sitemap) | Eixos de entrada | Itens no menu principal | Serviços visíveis no menu | Cliques até um serviço | URL espelha a navegação | Setor ↔ serviço | Páginas de 1º nível com H1 | Problemas encontrados |
|---|---|---|---|---|---|---|---|---|---|
| **ISQ Brasil (atual)** | 352 | Serviços (4 linhas) + Soluções (11 setores) | 8 | Não (só as linhas) | 2 | Não (serviços soltos na raiz: `/tofd`) | **Não — setores são becos sem saída** | **0 de 8** | `/pagina-exemplo` no ar, link trocado, texto trocado, erros de digitação em URLs |
| **Grupo ISQ** | 621 | Solutions (16 setores) + Services (8 linhas) + "find the right service" | 6 | Não (só as linhas) | 2 | Parcial (`/service/x`, sem a linha) | Não medido | 49 de 60 | Linha "Training" sem nenhum serviço; "Verification" repete "Inspection"; linha COVID-19 ainda no ar; resposta média 4,5 s |
| **Priner** | 585 | Linhas de serviço (6); setor só em banners | 7 (+ 7 utilitários) | **Sim (39)** | **1** | **Sim** (`/linha/serviço`) | Fraco | 51 de 56 | Lista de serviços duplicada no HTML; barra utilitária carregada |
| **Axess** | 364 | **Capacidades (7) + Setores com subsetores** + "Your industry" na home | 4 grupos | **Sim (~40)** | **1** | **Sim** | **Sim** | **74 de 74** | Nenhum relevante |
| **Kot Engenharia** | 180 | Institucional; serviços só na home | 9 (lista plana) | Não | — (cards de serviço **sem página**) | Não | Não (setores numa página só) | 8 de 15 (home sem H1) | Serviços não navegáveis |
| **HRD Engenharia** | 21 | 4 serviços-marca por ciclo de vida do ativo | 6 | **Sim (4, com frase de uma linha)** | **1** | Sim (`/vision`) | Não (setor só nos cases) | **16 de 16** | Não escala para muitos serviços |
| **GMAC Engenharia** | 37 | 3 tipos de ensaio | 6 + menu "mais" | Parcial | 1 | **Não** (`/cópia-cópia-cópia-1-1`) | Não | 8 de 13 | **Rótulo ≠ destino** ("LGPD" → `/cópia-inspeção-de-equipamentos-9`) |
| **Lando Norris** | — | Conteúdo pessoal (On Track, Off Track, Calendário, Loja) | 5 | — | — | — | — | — | Referência de experiência, não de estrutura |

### O que separa os melhores
1. **Os serviços aparecem no próprio megamenu** (Axess, Priner, HRD): um clique da home até qualquer serviço. No ISQ atual e no Grupo ISQ, o menu mostra só as linhas, e o serviço fica a dois cliques.
2. **Dois eixos cruzados** (Axess): "o que fazemos" (capacidades) **e** "para quem" (setores com subsetores), com páginas de setor que levam aos serviços. É exatamente o *one-stop shop* que o tech lead pediu. No ISQ atual o eixo setor existe, mas não leva a lugar nenhum.
3. **A URL espelha o menu** (Axess, Priner): `/inspecao/tanques-de-armazenamento`. Ajuda o visitante a se localizar, ajuda o SEO e facilita a manutenção.
4. **Higiene básica:** H1 em toda página, nenhum link para página de exemplo, rótulo = destino. Axess e HRD acertam 100%; GMAC e o ISQ atual falham.
5. **Uma frase por item no menu** (HRD): ajuda quem não conhece o nome técnico do serviço a escolher sem abrir páginas.

## 3. Diagnóstico do isqbrasil.com.br atual

- **Serviços:** 4 linhas no megamenu (Engenharia e Consultoria; Inovação e P&D; Inspeções e Testes; Normas Regulamentadoras). As páginas das linhas listam **41 serviços**, mas o site anuncia "60+". A distribuição é desigual: 22, 2, 12 e 5.
- **URLs planas:** todos os serviços ficam na raiz (`/phased-array`, `/tofd`, `/gestao-nr12`), então o endereço não diz a que linha o serviço pertence.
- **Soluções (setores) sem saída:** `/solucoes` não linka nenhum conteúdo, e `/solucoes/petroleo-e-gas` linka só "Política de privacidade", que aponta para **`/pagina-exemplo`** (a página de exemplo do WordPress).
- **Erros de conteúdo:** o card "Estudos de confiabilidade" leva à página de Ensaios Não Destrutivos; a descrição de "Análises CFD" é o texto de Escaneamento 3D; há erros de digitação nas URLs (`/servicos/inspescoes-e-testes`, `/machine-learning-e-bid-data`).
- **SEO:** nenhuma das 8 páginas lidas tem H1 (no site inteiro, 246 de 344 não têm).

## 4. Princípios para a nova árvore

1. **Todo serviço a um clique da home** (pelo megamenu) e **qualquer página a no máximo três**.
2. **Dois eixos cruzados:** *Serviços* (o que fazemos) e *Setores* (para quem). Toda página de setor lista os serviços que se aplicam a ela; toda página de serviço lista os setores que atende e os serviços relacionados.
3. **A URL espelha a navegação:** `/servicos/<linha>/<serviço>`, `/setores/<setor>`.
4. **A página de serviço é a página de entrada principal.** A maior parte das visitas chega pelo Google direto nela, então ela precisa se sustentar sozinha: o que é, quando é exigido (norma), o que se entrega, setores atendidos, unidade que atende, casos, perguntas frequentes e o CTA "Solicitar orçamento deste serviço", com o contato já roteado.
5. **Uma frase de uma linha** sob cada linha de serviço no megamenu.
6. **Um caminho para quem não sabe o nome do serviço:** "Encontrar um serviço" (busca com filtros por setor, ativo e norma) e o mapa de soluções.
7. **Prova a um clique:** números com fonte, clientes, acreditações e unidades na home e em "O ISQ".
8. **Higiene obrigatória:** H1 único por página, rótulo igual ao destino, nada de páginas de teste públicas, redirecionamento 301 de todo endereço antigo.

## 5. Proposta de mapa do site

> **Taxonomia inicial decidida em 03/12/2026 (rodada 3):** as **4 linhas de serviço** do site atual (Inspeções e Testes, Engenharia e Consultoria, Normas Regulamentadoras, Inovação e P&D), a **ISQ Academy numa área separada** do megamenu e **5 setores** (Petróleo e Gás, Energia, Infraestrutura de Pesquisa, Construção Civil, Meio Ambiente e Sustentabilidade — nomes adaptados ao português do Brasil na rodada 4). Substitui a proposta de 6 linhas de 26/11. Falta mapear os 41 serviços publicados nas 4 linhas e conferir com o ISQ.

```mermaid
flowchart TB
  HOME["Home<br/>Delivering trust"]

  subgraph UTIL["Faixa utilitária"]
    U1["Trabalhe conosco ↗"]
    U2["Ouvidoria ↗"]
    U3["PT · EN · ES"]
  end

  subgraph SERV["Serviços"]
    S0["Todos os serviços<br/>+ Encontrar um serviço"]
    S1["Inspeções e Testes"]
    S2["Engenharia e Consultoria"]
    S3["Normas Regulamentadoras"]
    S4["Inovação e P&D"]
    SX["Página do serviço<br/>/servicos/linha/serviço"]
  end

  ACAD["ISQ Academy ↗<br/>(área separada do megamenu)"]

  subgraph SET["Setores"]
    T0["Todos os setores<br/>+ mapa de soluções"]
    T1["Petróleo e Gás · Energia ·<br/>Infraestrutura de Pesquisa ·<br/>Construção Civil ·<br/>Meio Ambiente e Sustentabilidade"]
  end

  subgraph ISQ["O ISQ"]
    I1["Quem somos"]
    I2["Unidades<br/>(mapa de presença)"]
    I3["Acreditações e laboratórios"]
    I4["Grupo ISQ no mundo"]
    I5["Sustentabilidade"]
    I6["Governança e transparência"]
  end

  subgraph INS["Insights"]
    N1["Artigos técnicos"]
    N2["Notícias"]
    N3["Casos e projetos"]
  end

  CTA["Fale com um especialista<br/>/contato (roteado por serviço e unidade)"]

  HOME --> SERV & SET & ISQ & INS
  HOME -.-> UTIL
  HOME -.-> ACAD
  S0 --> S1 & S2 & S3 & S4
  S1 & S2 & S3 & S4 --> SX
  T0 --> T1
  T1 <-->|serviços do setor| SX
  SX -->|unidade que atende| I2
  N3 <-->|caso ligado ao serviço| SX
  SX --> CTA
  T1 --> CTA
  I2 --> CTA
  HOME --> CTA
```

### Árvore e URLs

| Seção | URL | Conteúdo |
|---|---|---|
| Home | `/` | "Delivering trust", faixa de números, dupla entrada (serviços e setores), prova (clientes, acreditações), mapa de presença, CTA |
| Serviços | `/servicos` | Índice por linha + "Encontrar um serviço" (busca e filtros) |
| Linha de serviço | `/servicos/<linha>` | Frase da linha, lista dos serviços, setores mais atendidos, casos |
| Serviço | `/servicos/<linha>/<serviço>` | Página de entrada principal (ver princípio 4) |
| Setores | `/setores` | Índice + mapa de soluções |
| Setor | `/setores/<setor>` | Desafios do setor, serviços aplicáveis, casos, normas, CTA |
| O ISQ | `/o-isq` e subpáginas | Quem somos, unidades (`/o-isq/unidades/<unidade>`), acreditações e laboratórios, Grupo ISQ, sustentabilidade, governança e transparência |
| Insights | `/insights` e `/insights/<slug>` | Artigos técnicos, notícias, casos (filtro por tipo, setor e serviço) |
| Contato | `/contato` | Formulário com assunto, serviço e unidade (pré-preenchidos quando vêm de uma página) |
| Externos | — | Trabalhe conosco (TOTVS), Ouvidoria (contatoseguro), ISQ Academy |
| Legais | `/privacidade`, `/cookies` | LGPD |

Os endereços antigos (`/phased-array`, `/nr-13`, `/solucoes/...`) recebem **301** para os novos. A lista completa entra na Fase 4 do plano de transição.

## 6. Jornadas

| # | Quem | Ponto de partida | Caminho | Cliques até o objetivo |
|---|---|---|---|---|
| J1 | Engenheiro com uma necessidade técnica | Google: "inspeção NR-13 vaso de pressão" | Página do serviço → "Solicitar orçamento deste serviço" | **0 → 1** |
| J2 | Comprador que sabe o serviço | Home | Megamenu Serviços → serviço → orçamento | **1 → 2** |
| J3 | Gestor de um setor | Home | Setores → setor → serviço → orçamento | **2 → 3** |
| J4 | Não sabe o nome do serviço | Home | Encontrar um serviço (filtro por setor, ativo ou norma) ou mapa de soluções → serviço | **2** |
| J5 | Avaliando o ISQ como fornecedor | Home | Prova na home (números, clientes, acreditações) → O ISQ → Unidades / Acreditações → contato | **1 → 3** |
| J6 | Profissional em busca de formação | Home | Megamenu → área ISQ Academy ↗ | **1** |
| J7 | Candidato | Qualquer página | Faixa utilitária → Trabalhe conosco ↗ | **1** |

```mermaid
flowchart LR
  G(["Google"]) --> SP["Página do serviço"]
  H(["Home"]) --> MM["Megamenu Serviços"] --> SP
  H --> ST["Setor"] --> SP
  H --> F["Encontrar um serviço<br/>ou mapa de soluções"] --> SP
  H --> P["Prova: números, clientes,<br/>acreditações, unidades"] --> U["Unidade"]
  SP --> C[["Orçamento roteado<br/>(serviço + unidade)"]]
  U --> C
  ST --> C
```

## 7. Metas mensuráveis (para validar o Figma e o site pronto)

| Meta | Atual (isqbrasil) | Alvo |
|---|---|---|
| Cliques da home até qualquer serviço | 2 | **1** |
| Profundidade máxima de qualquer página | — | **3** |
| Páginas de setor que levam a serviços | 0 de 11 | **todas** |
| Páginas com H1 único | 98 de 344 | **100%** |
| Links para páginas de exemplo/teste | sim | **0** |
| Endereços antigos sem destino (404) | — | **0** (301 para todos) |
| Rótulo do menu igual ao destino | não medido | **100%** (teste automático) |

## 8. Decisões

### Decididas na rodada 1 (03/12/2026)

| # | Decisão |
|---|---|
| 1 | **Dois eixos cruzados**: Serviços × Setores, com links nos dois sentidos |
| 2 | **Todo serviço no megamenu** (1 clique), com uma frase de uma linha sob cada linha de serviço (padrão HRD) |
| 3 | **URL com a linha**: `/servicos/<linha>/<serviço>`; mudança de linha resolve-se com 301 |
| 4 | As **6 linhas** vão ao produto e ao ISQ como **rascunho a validar** (a taxonomia final é deles) |
| 5 | **"Encontrar um serviço"** entra na primeira versão, simples (busca e filtros no navegador) |

### Decididas na rodada 2 (03/12/2026)

| # | Decisão |
|---|---|
| 8 | **Ordem da home** em 10 blocos (§9) é a base para o Figma |
| 9 | **Valores** (6 cards) na home, no bloco "Por que o ISQ", e também em "O ISQ" |
| 10 | O item de menu se chama **Blog** (`/blog`), com filtros por tipo (artigos técnicos, notícias, casos), setor e serviço — substitui "Insights" |
| 11 | **Tudo o que é conteúdo é editável no CMS** pelo Marketing; serviços e setores com rascunho e aprovação técnica |
| 12 | A **hospedagem** (Node.js + Postgres? onde?) vai à TI antes da escolha do CMS |

### Decididas na rodada 3 (03/12/2026)

| # | Decisão |
|---|---|
| 17 | **CMS: Payload 3**, dentro do próprio Next.js, com Postgres. Exige migrar o projeto para **Next.js 16 e next-intl 4** (o Payload 3.94 não aceita o Next 15.5), o primeiro passo técnico |
| 18 | **Nuvem** (resposta da TI): proposta ao tech lead — **Vercel** (site), **Postgres gerenciado** (Neon) e **Vercel Blob** (mídia do CMS). Domínio e SSL ficam com o tech lead de desenvolvimento do ISQ Brasil |
| 19 | **4 linhas de serviço** (as do site atual) e **5 setores** (ver §5) |
| 20 | **ISQ Academy** numa área separada do megamenu, apontando para o site atual da Academy até existir página própria |
| 21 | **Formulário com LGPD**: aviso de privacidade com link, caixa de consentimento, coleta mínima e prazo de guarda definido pelo comercial (não há regra interna, mas a lei vale) |

### Decididas na rodada 4 (03/12/2026) — modelo de conteúdo

| # | Decisão |
|---|---|
| 23 | **Coleções** do Payload: `unidades`, `linhas-de-servico`, `servicos`, `setores`, `posts` (tipo artigo, notícia ou caso), `clientes`, `midia` (Vercel Blob) e `usuarios`. **Blocos únicos** (*globals*): `indicadores` (cada número com valor, rótulo, fonte e data), `valores` (os 6 cards) e `contato` (telefones, e-mails e destinos dos leads) |
| 24 | **Idiomas** pela localização nativa do Payload, por campo: pt (padrão), en e es; texto sem tradução aparece em português |
| 25 | **Papéis**: admin (tudo); técnico (aprova serviços e setores); marketing (publica direto blog, notícias, casos, unidades, indicadores e clientes; em serviços e setores, só rascunho) |
| 26 | Plugins oficiais **`plugin-redirects`** (301 das URLs antigas e de slugs que mudarem, sem deploy) e **`plugin-seo`** (título e descrição por página) |
| 27 | Nomes em **português do Brasil**: "Infraestrutura de Pesquisa" e "Meio Ambiente e Sustentabilidade" |
| 28 | Ordem técnica: (1) Next.js 16 + next-intl 4, sem mudança visual → (2) Payload + Postgres → (3) coleções → (4) dados iniciais, incluindo a importação dos 180 posts — cada passo com build verde e commit próprio |
| 29 | Postgres local em contêiner até o Neon ser provisionado |

### Em aberto

1. Mapear os 41 serviços publicados nas 4 linhas e conferir com o ISQ.
2. Relações entre as coleções e o ambiente em contêiner — rodada 5.
3. Visual de tudo — depende do **Figma**.

## 9. Home — composição proposta (rodada 2)

A home responde, nesta ordem, às perguntas de quem chega: *o que o ISQ faz e para quem* → *posso confiar?* → *quão longe vai* → *onde está* → *está ativo?* → *como falo com alguém*. Cada seção é curta (divulgação em camadas, técnica do Hollyland) e leva a uma página mais profunda.

| # | Seção | Conteúdo | Origem da decisão |
|---|---|---|---|
| 1 | **Cabeçalho** | Faixa utilitária + logo + megamenu (Serviços, Setores, O ISQ, Blog) + CTA | Tech lead (ponto 1) — feito |
| 2 | **Hero** | H1 **"Delivering trust"** + frase de posicionamento (engenharia integrada, *one-stop shop*) + 2 CTAs (Encontrar um serviço · Falar com um especialista) + **faixa de 4 números com fonte** | Tech lead (pontos 7–9); Grupo ISQ já usa o H1; Hollyland (métrica + faixa de números) |
| 3 | **Como podemos ajudar** | Dupla entrada: as 6 linhas de serviço (cards com a frase de uma linha) e os **setores em cards** | Decisões 1 e 2; tech lead (ponto 4, cards para segmentos) |
| 4 | **Quem confia no ISQ** | Mural de logos de clientes | Kot, HRD e Priner colocam a prova logo no começo |
| 5 | **Mapa de soluções** | Explorador por ativo: o *one-stop shop* em um olhar | Tech lead (ponto 6); estudo dos mapas |
| 6 | **Por que o ISQ** | Os **6 valores em cards** + acreditações e laboratórios + 50 anos do grupo | Tech lead (ponto 4, cards para valores); brand book |
| 7 | **Onde estamos** | Mapa de presença (Brasil + Grupo ISQ no mundo), unidade com foto | Tech lead (ponto 5); estudo dos mapas |
| 8 | **Do blog** | 3 conteúdos recentes (artigo técnico, notícia, caso) | Pedido dos stakeholders; mostra que a empresa está ativa |
| 9 | **Fale com um especialista** | CTA final + contato roteado por serviço/unidade | Jornadas J1–J5 |
| 10 | **Rodapé** | Mapa do site completo (serviços, setores, O ISQ), Ouvidoria, canal de denúncia, LGPD, Grupo ISQ, redes | Priner, GMAC (compliance no rodapé) |

O que **não** entra na home (vai para "O ISQ"): história, governança, equipe, sustentabilidade em detalhe.

## 10. Blog e publicação pelo Marketing (rodada 2)

**Pedido:** o blog é esperado pelos stakeholders, e o Marketing/Comunicação precisa publicar sem depender de desenvolvedor.

**Fatos do site atual** (API do WordPress, 03/12/2026, uma requisição):
- **180 posts**, com conteúdo em HTML limpo (sem marcação do Elementor) — migrar ou ler pela API é viável.
- **O post mais recente é de 26/06/2025**: o blog está parado há cerca de 17 meses.
- Muitos "posts" são, na verdade, **páginas de serviço** importadas em lote em 26/02/2024 (`/nr-13/`, `/analise-modal/`, `/avaliacao-ffs-api-579/`…). No site novo, elas viram páginas de serviço (`/servicos/<linha>/<serviço>`), e só os artigos de verdade vão para o blog.
- Há post vazio (`/avaliacao-estrutural/`, 0 caracteres).

**Decisão (03/12/2026, rodada 3): Payload CMS**, depois que a TI liberou Node.js + Postgres em nuvem e sem exigência interna de LGPD para os leads. Comparação que embasou a escolha:

| Opção | Como funciona | A favor | Contra |
|---|---|---|---|
| **WordPress *headless*** | O Marketing continua no wp-admin; o Next.js lê os posts pela API e gera as páginas | Zero treinamento; os 180 posts já estão lá | Mantém o passivo de segurança e atualização do WordPress atual (ataques de senha, PHP 8.0 sem suporte); dois sistemas para manter |
| **Payload CMS** (código aberto, em TypeScript) | Roda dentro do próprio Next.js, com painel em `/admin` e banco Postgres | Conteúdo tipado (princípio 4); um só sistema para blog, serviços, unidades e números; rascunho e aprovação; sem licença | Exige hospedagem com Node e banco; migração dos posts; treinamento |
| **CMS como serviço** (Sanity, Contentful, Storyblok) | Painel hospedado pelo fornecedor | Editor maduro, sem servidor para manter | Custo por usuário/uso; dados com terceiros; dependência do fornecedor |
| **CMS sobre o Git** (Keystatic, Decap) | Posts viram arquivos no repositório, editados por um painel | Gratuito, versionado | Fluxo de publicação pensado para desenvolvedores; cada post dispara um novo deploy |
