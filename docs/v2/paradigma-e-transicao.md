# Site ISQ Brasil v2 — paradigma de desenvolvimento e plano de transição

> Documento de planejamento. Data: 26/11/2026. Status: **aguardando as telas do Figma** (equipe de design e produto). Nada aqui substitui o Figma: este documento define *como* vamos construir e *em que ordem* vamos migrar, para que a implementação seja rápida e sólida quando as telas chegarem.
>
> Documentos irmãos: [arquitetura-de-informacao.md](./arquitetura-de-informacao.md) (árvore de páginas e jornadas) e [estudo-mapas.md](./estudo-mapas.md) (mapa de presença e mapa de soluções).

---

## 1. Por que o paradigma muda

A versão 1 (até 25/11/2026) foi construída como uma experiência **cinematográfica e autoral**: cada seção tinha um dispositivo visual próprio (WebGL no Hero e na pausa visual, parallax de profundidade, tipografia cinética, cursor em forma de retículo, abertura de "calibração"), inspirada nas técnicas do site do Lando Norris. O desenvolvimento também fazia o papel de design.

Três fatos mudaram a direção em 26/11/2026:

1. **Retorno do tech lead** — nove pontos: nada de ícone no vazio (header de verdade), nada de cursor customizado, usar o brand book do ISQ (e não o de slides usado antes), cards para valores e segmentos, mapa de presença com fotos e serviços, mapa de soluções, slogan "Delivering trust", posicionamento de engenharia integrada e de *one-stop shop*.
2. **Brand book oficial do ISQ** — a paleta e a tipografia da v1 (navy `#0B1623`, vermelho `#D60000`, serifa Fraunces) não pertencem à marca.
3. **As telas passam a vir do Figma**, desenhadas pela equipe de design e produto.

Consequência: o site deixa de ser uma peça autoral e passa a ser um **produto institucional fiel à marca**, com foco em informação, jornada e conversão — com impacto visual, mas contido.

### 1.1 É um site novo, em Next.js e TypeScript

O site novo **não é uma reforma do WordPress atual** (isqbrasil.com.br, Elementor). É uma aplicação construída do zero:

| Camada | Escolha | Por quê |
|---|---|---|
| Framework | **Next.js 16.5** + **next-intl 4.16** (App Router; migrado da 15.5 em 03/12/2026, task 1498, porque o Payload 3.94 não aceita a 15.5) | Páginas geradas no servidor ou na compilação (SEO e velocidade), rotas por pasta, imagens e fontes otimizadas, internacionalização |
| CMS | **Payload 3**, dentro do próprio Next.js (painel em `/admin`), com Postgres | Conteúdo tipado editado pelo Marketing, rascunho e aprovação, plugins oficiais de redirecionamento, SEO, busca e formulários |
| Nuvem | **Vercel** (site) + **Postgres gerenciado** (Neon) + **Vercel Blob** (mídia) — proposta ao tech lead | Hospedagem da mesma empresa do Next.js; adaptadores oficiais do Payload para os três |
| Linguagem | **TypeScript** (modo estrito) | Conteúdo, taxonomia e componentes tipados: um serviço sem setor ou uma unidade sem endereço viram erro de compilação, não página quebrada no ar |
| UI | React 19 + Tailwind CSS v4 | Componentes reutilizáveis e tokens da marca num só lugar (`@theme`) |
| Idiomas | next-intl (pt, en, es) | URLs por idioma e textos fora do código |
| Movimento | CSS e Motion para a interface; vídeos curtos gerados com HyperFrames quando o Figma pedir peças animadas | Mantém o princípio 6 (movimento contido) e o orçamento de desempenho |

Decidido em 03/12/2026 (rodada 3), depois das respostas da TI (Node.js + Postgres em nuvem; domínio e SSL com o tech lead de desenvolvimento do ISQ Brasil; sem exigência interna de LGPD). Segue em aberto a integração do formulário com o Ploomes.

## 2. Paradigma v2 — os princípios

| # | Princípio | O que significa na prática |
|---|---|---|
| 1 | **O Figma é a fonte de verdade das telas** | Implementamos o que está desenhado, com fidelidade. Antes do Figma, o desenvolvimento contribui com estudos, viabilidade e dados (como agora); depois, com retorno técnico. Nada de inventar visual autoral sem tela. |
| 2 | **A marca oficial é requisito, não inspiração** | Cores, tipografia, logo e tom de voz seguem o brand book do ISQ. Vermelho é *accent* — nunca conduz a interface. Verde só em sustentabilidade. Voz ativa, "Talentos", "fazer acontecer". |
| 3 | **Tokens semânticos, sincronizados com o Figma** | Nenhum hex solto em componente. Os nomes dos tokens espelham as variáveis do Figma (ex.: `--color-brand`, `--color-ink`, `--color-surface`). Os nomes herdados da v1 (`isq-navy`, `isq-steel`, `font-serif`…) serão renomeados quando o Figma chegar. |
| 4 | **Conteúdo estruturado e tipado, separado da apresentação** | Unidades, setores, serviços, números e clientes vivem em `src/data/*` (tipados) ou num CMS — nunca espalhados no JSX. **Uma única taxonomia canônica** de setores × serviços alimenta menu, cards, mapas e páginas. |
| 5 | **Informação antes de efeito (clean)** | Entrada dupla por **Segmento** e por **Serviço**; divulgação em camadas (título → número → frase → visual → detalhe); prova sempre visível (números com fonte, clientes, acreditações). |
| 6 | **Movimento contido** | Permitido: revelar uma vez ao entrar na tela, transições curtas de estado (hover, foco, abrir/fechar), contadores. Proibido: WebGL decorativo, parallax de texto, cursor customizado, abertura que bloqueia o conteúdo, *scroll-jacking*. Sempre respeitar `prefers-reduced-motion`. |
| 7 | **Sistema de componentes, não seções autorais** | Componentes reutilizáveis alinhados aos componentes do Figma (Card, StatStrip, SectionHeader, Map, CTA, etc.). Uma seção é composição de componentes. |
| 8 | **Orçamentos não negociáveis** | Desempenho (sem three.js/R3F no bundle; LCP e CLS no verde), acessibilidade WCAG 2.1 AA (contraste verificado — ver §4.1), SEO (conteúdo renderizado no servidor, JSON-LD, URLs estáveis). |
| 9 | **Licenças comprovadas** | Só entram fontes, imagens e dados geográficos com licença de uso **web** documentada. |
| 10 | **Continuidade do site no ar** | Vale a diretriz do isqbrasil.com.br: o site nunca sai do ar nem piora a navegação. A virada para a v2 é planejada com redirecionamentos, ambiente de homologação e caminho de volta (§7, Fase 4). |
| 11 | **Uma mudança por vez, verificável** | PRs pequenos, build e lint verdes, e a conferência visual é do Pedro (sem preview automático). Mensagens de commit no padrão do projeto. |

## 3. Decisões já tomadas (26/11/2026)

| Decisão | Valor |
|---|---|
| Fidelidade do sistema visual | **Fiel ao brand book** |
| Grau da limpeza | **Reset clean** (remover cursor, abertura, WebGL, parallax e transições autorais) |
| Ordem | Fundação (design system + header) primeiro — **feita**, ainda não commitada |
| Vermelho da marca | **`#CB333B`** (confirmado pelo Pedro) |
| Fontes provisórias | Archivo (≈ DIN, títulos) + Carlito (≈ Calibri, corpo) até o Figma definir |
| Estrutura (rodadas 1 a 3, 03/12/2026) | Dois eixos (Serviços × Setores), todo serviço no megamenu, URL `/servicos/<linha>/<serviço>`, home em 10 blocos, menu "Blog", tudo editável no CMS — detalhes em [arquitetura-de-informacao.md](./arquitetura-de-informacao.md) |
| Taxonomia inicial | 4 linhas de serviço (Inspeções e Testes, Engenharia e Consultoria, Normas Regulamentadoras, Inovação e P&D), ISQ Academy em área separada, 5 setores (Petróleo e Gás, Energia, Infraestrutura de Pesquisa, Construção Civil, Meio Ambiente e Sustentabilidade) |
| Modelo de conteúdo (rodada 4) | Coleções e blocos únicos do Payload, idiomas por campo, papéis admin/técnico/marketing, plugins de redirecionamento e SEO, Postgres local em contêiner — detalhes em [arquitetura-de-informacao.md](./arquitetura-de-informacao.md) |
| CMS e nuvem | Payload 3 + Postgres; Vercel + Neon + Vercel Blob (proposta ao tech lead); migração para Next.js 16 e next-intl 4 |
| Formulário | Aviso de privacidade, consentimento e prazo de guarda (LGPD) |

## 4. Fatos de marca levantados

### 4.1 Cor e contraste (WCAG 2.1)

| Combinação | Contraste | Uso permitido |
|---|---|---|
| Vermelho `#CB333B` sobre branco | 5,15:1 | Texto e UI (AA) |
| Vermelho `#CB333B` sobre off `#F5F5F3` | 4,72:1 | Texto e UI (AA, no limite) |
| Branco sobre vermelho `#CB333B` (botão) | 5,15:1 | AA |
| Branco sobre vermelho escuro `#A82A31` (hover) | 6,91:1 | AA |
| Tinta `#17191C` sobre branco / off | 17,6 / 16,1:1 | AAA |
| **Cinza da marca `#9D9E9E` sobre branco** | **2,69:1** | **Reprova — nunca como texto.** Só linhas, bordas e elementos decorativos. Para texto secundário, usar a tinta com opacidade ou um cinza ≥ 4,5:1. |
| Cinza `#9D9E9E` sobre tinta | 6,56:1 | AA (texto claro em fundo escuro) |
| Verde `#329350` sobre branco | 3,87:1 | Só texto grande ou ícones (e só em sustentabilidade) |

**Atenção:** os arquivos vetoriais oficiais do logo (`logo ISQ.pdf`, `logo-20-anos.ai`) estão preenchidos com **`#D60000`**, e não com `#CB333B`. No site, o componente `IsqLogo` usa `currentColor`, então o logo herda o token `#CB333B`. **Alinhar com a equipe de design** qual vermelho o Figma usa para o logo, para não termos dois vermelhos lado a lado.

### 4.2 Logo

- Não há SVG na pasta recebida, mas o **PDF e o `.ai` são 100% vetoriais** (4 e 6 caminhos, nenhuma imagem raster) e foram convertidos para SVG.
- O componente atual `src/components/ui/IsqLogo.tsx` **já é a geometria oficial**: os mesmos 4 caminhos do PDF (moldura, S+Q, haste e pingo do "i"), apenas recortados (deslocamento de −17 e −42 no quadro de 1080). Nada a trocar.
- A **moldura "almofada"** do logo (arquivo `Contorno logo ISQ`) é um elemento gráfico da marca que pode ser reaproveitado — por exemplo, como pino do mapa de presença ou como moldura de fotos. Sugestão para a equipe de design.
- Existe o logo comemorativo **"20 anos"** (vetorial). Perguntar se haverá campanha de 20 anos do ISQ Brasil.
- Falta, se existir: a assinatura com **"GRUPO ISQ"** em cinza (arquitetura de marca do brand book) e a versão branca em formato vetorial utilizável (há só `.eps`; o `IsqLogo` resolve com `currentColor`).

### 4.3 Tipografia

**O que o brand book manda:** Calibri para documentos e comunicação; DIN para peças institucionais e publicitárias.

**O que o próprio brand book usa:** o PDF do brand book foi diagramado no Canva com **Open Sans e Inter** (mais Canva Sans e Roboto pontuais). Nenhuma página embute DIN ou Calibri; as amostras dessas fontes são imagens.

**Fontes recebidas em 26/11** (`Downloads/Fontes`):

| Arquivo | O que é de fato | Problemas |
|---|---|---|
| `DINAlternate-Bold.ttf` | DIN Alternate, **Linotype** © 1988–2003 (a versão que vem no macOS) | Licença comercial; `fsType` = "pré-visualização e impressão"; baixado de site de terceiros (cufonfonts) → **não autoriza uso web** |
| `DINMediumAlternate.ttf`, `DINRegularAlternate.ttf` | **FF DIN**, de Albert-Jan Pool (FontShop, 1995) | Outro desenho de DIN (não combina com o Linotype acima); versão antiga com só 246 glifos; os dois arquivos se declaram família "DIN", estilo "Regular" (colidem); licença comercial |
| `EUROSTI3.ttf` | Eurostile Extended (DTC), "Converted by ALLTYPE" | Conversão não oficial, metadados quebrados (peso = 5); Eurostile não está no brand book; licença comercial |
| `eurostile-regular-maisfontes/`, `uni-sans/` | — | **Pastas vazias** (o download provavelmente falhou) |

**Conclusão:** os arquivos servem como **referência visual**, mas **não podem ir para produção** (licença e incoerência entre dois desenhos de DIN). Caminhos legítimos, a decidir com design e produto:

1. **DIN licenciada para web** — se o Grupo ISQ já tiver licença (ex.: DIN Next ou FF DIN com direito web), usar os WOFF2 oficiais via `next/font/local`. Perguntar à área de Comunicação e Imagem (C&I) do ISQ. Licença de desktop **não** cobre web.
2. **DIN aberta e fiel** — D-DIN (Datto, licença SIL OFL), muito próxima da DIN 1451, + Carlito (clone métrico aberto do Calibri).
3. **O que o brand book usa na prática** — Inter (e Open Sans), livres e excelentes para tela.

O que vale de verdade é a fonte que estiver no Figma. Até lá, ficam Archivo + Carlito.

## 5. Inventário do código atual e destino

| Área | Arquivos | Destino na v2 |
|---|---|---|
| Fundação | `globals.css` (tokens), `layout.tsx` (fontes), `Header.tsx` | **Feito (26/11)** — re-skin na marca, upperbar; renomear tokens quando o Figma chegar |
| Abertura e cursor | `IntroScreen`, `IntroBuffer`, `InspectionCursor` | **Removidos (26/11)** |
| Hero | `Hero`, `HeroHeading`, `HeroVisual`, `TechnicalOverlay`, `hero/scene/*` (WebGL) | Refazer pelo Figma ("Delivering trust" + faixa de números); remover a cena WebGL |
| Manifesto | `Manifesto`, `ManifestoDepth` | Provável substituição por "quem somos" curto; remover profundidade/parallax |
| Pausa visual | `ImageBreak`, `break/*` (WebGL) | Remover |
| Pilares | `Pillars`, `PillarsDepth`, `PillarsConverge` | Base para **cards de Valores e de Segmentos** (o tech lead aprovou o formato de card); remover leque, profundidade e transição autoral |
| Frentes | `Fronts`, `FrontEntry` | Reavaliar com o Figma (trilha horizontal fixada provavelmente sai) |
| Números | `Stats`, `StatCounter` | Vira o componente **StatStrip**; corrigir fundo escuro com cores fora dos tokens |
| Clientes | `Clients` | Mural de logos (já há pausa fora da tela) |
| Contato | `Contact`, `ContactFormModal`, `InspectionSeal` | Formulário real (hoje é **mock** com `console.info`) — integrar ao **Ploomes** e rotear por unidade/serviço |
| Utilitários de efeito | `ScanDivider`, `ChapterMarker`, `Tilt`, `Magnetic`, `lib/motion.ts`, `use3DCapable` | Manter só o que o Figma pedir; `Tilt`, `Magnetic` e `use3DCapable` tendem a sair |
| Rolagem suave | `SmoothScrollProvider` (Lenis) | Reavaliar: rolagem nativa é mais previsível e acessível; manter só se o Figma/produto pedir |
| Dados | `data/photoCredits.ts` (fotos do Unsplash) | Trocar por **fotos reais** do ISQ; criar `data/unidades`, `data/taxonomia`, `data/numeros` |
| SEO | `OrganizationJsonLd`, `WebSiteJsonLd` | Manter; acrescentar JSON-LD por unidade (ver estudo dos mapas) |
| Docs | `docs/motion-guide.md` | Parcialmente superado pelo princípio 6; revisar quando o Figma chegar |

**Dependências que saem quando as seções forem trocadas:** `three`, `@react-three/fiber`, `@react-three/drei`, `@types/three` (WebGL); `gsap` (se `Tilt`/`Magnetic` saírem); `lenis` (se a rolagem nativa for adotada). Isso reduz o JavaScript da home.

## 6. O que o site novo precisa herdar do site no ar

O isqbrasil.com.br (WordPress + Elementor) hoje entrega coisas que o site novo **não pode perder** na virada:

- **~350 URLs indexadas** (sitemap): `/solucoes/*`, `/servicos/*`, `/nr-13/`, `/contato/`, `/blog/` e posts → cada uma precisa de destino ou **redirecionamento 301**.
- **Formulário Ploomes** (gera leads reais) e o popup de contato.
- **JivoChat**, **Google Tag Manager** (medição) e os eventos de conversão.
- **Ouvidoria** (contatoseguro.com.br), **Trabalhe Conosco** (TOTVS), **ISQ Academy** (Google Sites).
- **Blog/Notícias** — centenas de posts. Decisão grande: migrar o conteúdo ou manter o WordPress como **CMS headless** (a equipe continua publicando no wp-admin e o Next.js consome a API). Ver §8.
- Conteúdo com erros conhecidos a **não** migrar como está: "20+ anos" × "25 anos", dois telefones de BH, "INOCAÇÃO", "MULTIDICIPLINARES", "p&id", "©2023".

## 7. Plano de transição

### Fase 0 — Preparação (agora, sem as telas)
- [x] Fundação de marca (tokens, fontes, header, remoções) — falta commitar.
- [x] Levantamento: brand book, logos, fontes, referências, presença e taxonomias do ISQ.
- [x] Estudo dos mapas ([estudo-mapas.md](./estudo-mapas.md)).
- [ ] Entregar à equipe de design/produto: este documento, o estudo dos mapas e a lista de insumos (§9).
- [ ] Pedir ao ISQ os insumos de conteúdo (§9) e a decisão da taxonomia canônica.
- [ ] Spikes técnicos que não dependem do visual: modelo de dados tipado (unidades, taxonomia, números) e geração do mapa em SVG a partir de dados abertos (medir peso).

### Fase 1 — Fundação pelo Figma (quando as telas chegarem)
- Importar as variáveis do Figma para os tokens (renomeando os legados).
- Fixar a tipografia final (com licença).
- Componentes base: botão, link, card, cabeçalho de seção, faixa de números, container, grid, header e footer conforme o Figma.

### Fase 2 — Seções e páginas
- Refazer a home seção por seção (Hero → Segmentos → Serviços → Presença → Soluções → Prova → Contato), **removendo a seção v1 correspondente no mesmo PR**.
- Páginas internas que o Figma trouxer (setor, serviço, unidade, quem somos, contato).
- Retirar as dependências de WebGL/efeitos à medida que deixarem de ser usadas.

### Fase 3 — Conteúdo, integrações e qualidade
- Conteúdo real (textos no tom de voz da marca, fotos reais, números oficiais), nos três idiomas.
- Formulário real com roteamento por unidade/serviço (Ploomes), GTM, chat.
- Auditorias: acessibilidade (AA), desempenho, SEO (metadados, JSON-LD, sitemap, hreflang).

### Fase 4 — Migração e virada sem sair do ar
- Mapa de redirecionamentos 301 das ~350 URLs (planilha origem → destino, testada por script).
- Ambiente de homologação com o domínio de teste; conferência com o mesmo roteiro da diretriz (computador, notebook 1366, celular; menu, formulários, busca).
- Plano de virada (DNS/hospedagem) em horário de pouco acesso, **com caminho de volta** documentado (o WordPress continua pronto para voltar).
- Conferência pós-virada: Search Console, 404, formulários (sem enviar leads reais de teste sem combinar), Analytics.

### Estratégia de branch
O Pedro trabalha na `main`. Como a v2 vai conviver por semanas com a v1, a recomendação é: **commitar a fundação na `main` agora** (o site em `main` não está publicado como produção) e, quando as seções começarem a ser trocadas, decidir se cada troca entra direto na `main` (PRs pequenos) ou numa branch de integração `v2`. Decisão do Pedro.

## 8. Decisões em aberto

| # | Decisão | Quem decide | Impacto |
|---|---|---|---|
| 1 | Fonte final (DIN licenciada, D-DIN, ou Inter/Open Sans) | Design + C&I do ISQ | Tokens, licença, peso |
| 2 | Vermelho do logo (`#CB333B` do token × `#D60000` dos arquivos) | Design | Consistência visual |
| 3 | ~~Taxonomia canônica~~ — **decidida em 03/12**: 4 linhas + Academy separada + 5 setores; falta mapear os 41 serviços nas linhas | Produto + ISQ | Menu, cards, mapas, URLs, SEO |
| 4 | Escopo do mapa de presença (só Brasil × Brasil + Grupo ISQ no mundo) | Produto | Dados, desenho |
| 5 | Conceito do mapa de soluções | Design + produto | Ilustração, dados |
| 6 | ~~Blog/notícias: migrar × WordPress headless~~ — **decidido em 03/12**: Payload CMS; os 180 posts migram (separando páginas de serviço de artigos) | Produto + TI | Arquitetura, operação |
| 7 | ~~Hospedagem da v2~~ — **nuvem** (TI, 03/12); proposta Vercel + Neon + Vercel Blob ao tech lead | TI / tech lead | Virada, custo |
| 8 | Rolagem suave (Lenis) fica ou sai | Design | Acessibilidade |
| 9 | Branch de integração `v2` ou PRs direto na `main` | Pedro | Fluxo |

## 9. Insumos a pedir (ISQ, design e produto)

1. **Lista oficial de unidades** do ISQ Brasil (sede, escritórios, laboratórios, bases de campo) com endereço, CEP, telefone, e-mail e o que cada uma faz.
2. **Fotos reais** de cada unidade e de equipes em campo/laboratório, com autorização de uso, seguindo o guia de fotografia do brand book.
3. **Serviços por unidade** e, se houver, estados onde o ISQ Brasil já atuou (para "onde atuamos").
4. **Taxonomia canônica** de setores × linhas de serviço × serviços.
5. **Números oficiais** (anos no Brasil, colaboradores, serviços, acreditações) com fonte.
6. **Clientes** que podem aparecer (autorização de uso de marca).
7. **Licença de fontes** (C&I) e o Figma com as variáveis de cor e tipo.
8. **E-mails de destino** dos leads por unidade/serviço (roteamento do formulário) e acesso à integração Ploomes.
9. Logo com assinatura **"GRUPO ISQ"** (se existir) e decisão sobre o logo **20 anos**.
