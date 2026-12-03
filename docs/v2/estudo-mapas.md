# Estudo — Mapa de presença e Mapa de soluções

> Insumo para a equipe de design e produto desenhar as telas no Figma. Data: 26/11/2026.
> Pedidos do tech lead que este estudo cobre: **(5) mapa com fotos das sedes e serviços do ISQ** e **(6) mapa de soluções**.
> Contexto geral: [paradigma-e-transicao.md](./paradigma-e-transicao.md).

---

## 1. Resumo

- **Presença real hoje é pequena no Brasil:** os sites públicos citam só **duas unidades** (Belo Horizonte, sede, e Rio de Janeiro), sem fotos nem serviços por unidade. Um mapa do Brasil com dois pontos parece vazio — por isso a proposta tem **dois níveis** (ISQ no Brasil e Grupo ISQ no mundo) e uma camada opcional de **"onde atuamos"**.
- **Nenhuma referência analisada mostra fotos das sedes** (nem a Axess, cujo mapa é o melhor do grupo de referências). Fotos reais por unidade seriam um diferencial do ISQ — e dependem de produção de fotografia.
- **Existem três taxonomias diferentes** de setores e serviços (brand book, isqbrasil.com.br e isqgroup.com). O mapa de soluções só pode ser desenhado em cima de **uma taxonomia canônica** — é a decisão de produto mais urgente.
- **Recomendação técnica:** mapa em **SVG gerado no servidor** a partir de dados geográficos abertos, com a **lista de unidades em HTML como fonte de verdade** (acessível, indexável, funciona sem JavaScript). Nada de mapa navegável com zoom (pesado e desnecessário) nem globo 3D (contra o tom clean).

## 2. Levantamento

### 2.1 Presença publicada (26/11/2026)

**ISQ Brasil** (fonte: isqbrasil.com.br/contato):

| Unidade | Endereço | Contato | Observações |
|---|---|---|---|
| Belo Horizonte – MG (sede) | Rua Estados Unidos, 22, Sion — CEP 30315-270 | contato@isqbrasil.com.br | **Dois telefones diferentes** no site (+55 31 9 8303-4733 e +55 31 9 3500-4465); o site do grupo lista (31) 3263-3263 e comercial@isqbrasil.com.br |
| Rio de Janeiro – RJ | Rua da Quitanda, 86, sala 244, Centro — CEP 20091-005 | +55 21 3747-1841 · isq@isqbrasil.com.br | — |

Não há laboratórios, bases de campo, fotos nem serviços por unidade publicados.

**Grupo ISQ** (fonte: isqgroup.com/contact, "Worldwide offices"): Portugal (Oeiras – Taguspark, sede), Espanha, Brasil, Angola (ISQAPAVE), Argélia, Cabo Verde (Labcal), China/Macau (IDQ), Timor-Leste e Guiana Francesa (Kourou). **São 9 países listados, mas a home do grupo diz "12 países com filiais locais"** — inconsistência a resolver antes de publicar números.

Números do grupo publicados: +250 serviços, 12 países, 23 empresas participadas, 16 laboratórios acreditados, +1.700 colaboradores, +76 acreditações, 50 anos. Números do Brasil: "20+ anos" (contador) **e** "25 anos" (texto), 60+ serviços, 300+ colaboradores.

### 2.2 As três taxonomias existentes

| Fonte | Setores | Linhas de serviço |
|---|---|---|
| **Brand book** (vídeos setoriais) | 6: Indústria, Aeronáutica, Energia, Ciências da Vida, Oil & Gas, Infraestruturas | — |
| **isqbrasil.com.br** | 12: Administração Pública, Aeronáutica e Aeroespacial, Agricultura e Agroindústria, Ambiente e Sustentabilidade, Comércio e Serviços, Construção Civil, Energia, Indústria de Processo, Infraestrutura de Investigação, Particulares, Petróleo e Gás | 4: Engenharia e Consultoria; Inovação e P&D; Inspeções e Testes; Normas Regulamentadoras (NR) |
| **isqgroup.com** | 16 (as acima + Automotiva, Saúde e Ciências da Vida, Smart Cities e Mobilidade, Turismo e Hotelaria, Transportes e Infraestruturas, Outras Indústrias) | 8: Engineering and Consultancy, Inspection, Metrology, Testing, Verification and Regulatory, Training (ISQ Academy), Innovation Accelerators, COVID-19 |

**Decisão (03/12/2026, rodada 3):** o site novo começa com as **4 linhas do site atual** (Inspeções e Testes, Engenharia e Consultoria, Normas Regulamentadoras, Inovação e P&D), a **ISQ Academy numa área separada** e **5 setores**: Petróleo e Gás, Energia, Infraestrutura de Pesquisa, Construção Civil, Meio Ambiente e Sustentabilidade (nomes adaptados ao português do Brasil na rodada 4). É sobre essa taxonomia que o mapa de soluções será desenhado. Como o brand book reserva o verde para sustentabilidade, o setor Meio Ambiente e Sustentabilidade é o único lugar natural para ele.

O posicionamento pedido pelo tech lead — **engenharia integrada** (ensaios, laboratórios) e **one-stop shop** (inspeção, inovação, ensaios, análises) — pede uma taxonomia de serviços mais próxima da do grupo (inspeção, ensaios, metrologia, engenharia, formação, inovação) do que das 4 linhas atuais do site brasileiro.

### 2.3 Referências de mapa

| Referência | O que faz | O que aproveitar | O que evitar |
|---|---|---|---|
| **Axess** (axessgroup.com) | Mapa-múndi estático com **etiquetas sempre visíveis** (país em negrito + cidades; sede destacada), ligadas aos pontos por linhas-guia. Página de contato com **chips de região**, **um card por escritório** (entidade, endereço, telefone) e **"Write to this office ›"**, que abre o formulário com o escritório pré-selecionado (`?office=…`). | A lista HTML semântica como base do mapa (o texto é acessível e indexável); o **roteamento do contato por unidade**; o destaque da sede; um único CTA "ver todos os escritórios". | A imagem de mapa fixa e as linhas-guia **ajustadas à mão** (cada nova unidade exige retrabalho); no celular o mapa vira rolagem horizontal; não há fotos (as 34 imagens da página são bandeiras). |
| **Priner** | Bloco "Atuamos em todo território nacional" com **seletor por estado** e endereços completos. | Mensagem de cobertura nacional; filtro por estado. | Seletor sem mapa nem foto. |
| **GMAC** | "Onde estamos" com CTA para filiais. | Bloco curto na home levando a uma página completa. | Pouca informação. |
| **isqgroup.com / isqbrasil.com.br** | Lista de texto, sem mapa. | — | — |

**Detalhe técnico da Axess** (inspecionado no navegador): cada país é um `li` posicionado em porcentagem (`bottom`/`left`) sobre um PNG; os pontos e as linhas-guia são SVGs individuais; a cidade-sede usa um modificador de classe (`--hq`). É simples e leve, mas não escala bem.

## 3. Mapa de presença — proposta

### 3.1 Conceito: presença em dois níveis

1. **ISQ no Brasil** (nível padrão): as unidades com **foto**, tipo (sede, escritório, laboratório, base), endereço e **serviços prestados ali**. Camada opcional **"onde atuamos"**: estados com projetos realizados, em tom suave — resolve o vazio de ter só duas unidades e comunica alcance nacional (como faz a Priner).
2. **Grupo ISQ no mundo**: os países do grupo, com o Brasil em destaque — reforça "50 anos", "16 laboratórios acreditados" e a credencial internacional (a confiança do "Delivering trust").

A troca entre os níveis é um controle simples (abas "Brasil" / "Mundo"), não zoom.

### 3.2 Anatomia

```
[Título + frase]                                   [Abas: Brasil | Mundo]
┌────────────────────────────────────────┐ ┌───────────────────────────────┐
│  Mapa (SVG)                            │ │ Card da unidade selecionada    │
│   • pinos (moldura "almofada" do logo  │ │  foto real                     │
│     como sugestão de forma)            │ │  tipo · cidade/UF              │
│   • estados "onde atuamos" (opcional)  │ │  endereço · telefone           │
│                                        │ │  serviços (chips → página)     │
└────────────────────────────────────────┘ │  [Falar com esta unidade]      │
 Lista de unidades (HTML) — fonte de verdade│  [Como chegar ↗]              │
                                           └───────────────────────────────┘
```

- **Falar com esta unidade** abre o formulário de contato com a unidade pré-selecionada (padrão Axess) → o lead chega ao e-mail certo.
- **Como chegar** é só um link para o Google Maps com o endereço (não embutimos mapa de terceiros: peso, cookies e LGPD).

### 3.3 Comportamento

| Contexto | Comportamento |
|---|---|
| Computador | Mapa + card lado a lado; passar o mouse destaca o pino; clicar seleciona e atualiza o card. |
| Celular | **Lista primeiro** (cards empilhados), mapa compacto acima como visão geral; tocar em um item destaca o pino. Sem rolagem horizontal. |
| Teclado | Pinos são botões na ordem da lista; `Enter` seleciona; o foco vai para o card. |
| Leitor de tela | A lista é o conteúdo; o mapa tem `role="img"` com resumo ("2 unidades no Brasil: Belo Horizonte e Rio de Janeiro"). |
| Sem JavaScript | Lista completa e mapa estático visíveis (renderizados no servidor). |
| Movimento reduzido | Sem animação de pinos; troca de card instantânea. |

### 3.4 Opções técnicas

| Opção | Como | Prós | Contras | Veredito |
|---|---|---|---|---|
| **A. Imagem + etiquetas posicionadas** (técnica da Axess) | PNG/SVG do mapa + `li` em % por cima | Simples, leve | Posições e linhas-guia ajustadas à mão; não escala; rolagem horizontal no celular | Só se o Figma pedir etiquetas sempre visíveis |
| **B. SVG gerado no servidor a partir de dados abertos** | Malha dos estados (IBGE) e países (Natural Earth) projetada com `d3-geo` **em Server Component**; latitude/longitude das unidades viram x/y automaticamente | Pontos se posicionam sozinhos; estilo 100% por tokens; nítido em qualquer tamanho; **zero JavaScript do mapa no navegador**; só a seleção é interativa | Precisa de um passo de preparo dos dados (simplificar a malha para pesar pouco) | **Recomendado** |
| **C. Mapa navegável** (MapLibre GL / Leaflet + tiles) | Zoom e arrasto, nível de rua | Familiar | ~200 KB+ de JS, provedor de tiles (custo/chave/cookies), difícil de deixar fiel à marca; exagero para 2–12 pontos | Não recomendado |
| **D. Globo 3D** (three.js / cobe) | Globo girando | Chama atenção | Contra o reset clean e o orçamento de desempenho; ruim de acessibilidade | Não recomendado |

**Dados geográficos abertos:** malhas territoriais do **IBGE** (estados) e **Natural Earth** (países, domínio público). Confirmar a citação de fonte exigida pelo IBGE.

### 3.5 Modelo de dados

```ts
type TipoUnidade = "sede" | "escritorio" | "laboratorio" | "base-operacional";

type Unidade = {
  id: string;                         // "belo-horizonte-sede"
  tipo: TipoUnidade;
  nome: Record<Locale, string>;       // pt / en / es
  pais: string;                       // "BR"
  uf?: string;                        // "MG"
  cidade: string;
  endereco: string;
  cep?: string;
  coordenadas: { latitude: number; longitude: number };
  telefone?: string;
  email?: string;                     // destino do lead desta unidade
  fotos: { src: string; alt: Record<Locale, string>; credito?: string }[];
  servicos: string[];                 // ids da taxonomia canônica
  setores?: string[];                 // ids da taxonomia canônica
  acreditacoes?: string[];
};

type PaisDoGrupo = {
  codigo: string;                     // ISO 3166-1, ex.: "PT"
  empresa: string;                    // "ISQ", "ISQAPAVE", "Labcal"…
  cidade?: string;
  site?: string;
  sede?: boolean;
};
```

Começa como dados tipados no repositório (`src/data/unidades.ts`); migra para CMS se produto quiser que a equipe edite sem desenvolvedor.

### 3.6 SEO

- Um bloco **JSON-LD por unidade** (`ProfessionalService` com `address`, `geo`, `telephone`, `parentOrganization`) — ajuda a aparecer em buscas locais ("inspeção industrial Belo Horizonte").
- Âncora ou página por unidade (`/unidades/belo-horizonte`), se o Figma trouxer página de unidade.

### 3.7 Riscos

- **Conteúdo** é o caminho crítico: sem lista oficial, coordenadas e fotos reais, o mapa não existe.
- **Números inconsistentes** (12 × 9 países; 20+ × 25 anos) não podem ir para o ar.
- Fotografia precisa seguir o guia do brand book (luz natural, composição fora do centro, ações reais).

## 4. Mapa de soluções — conceitos

O objetivo é mostrar, num olhar, que o ISQ resolve muita coisa para o mesmo cliente (*one-stop shop*) — e levar a pessoa ao serviço certo.

| Conceito | Como funciona | Impacto | Clareza | Custo de produção | Acessibilidade |
|---|---|---|---|---|---|
| **A. Matriz setor × linha de serviço** | Tabela/grade: linhas = setores, colunas = linhas de serviço; cada célula leva às soluções | Médio | **Alta** | Baixo | **Excelente** (é uma tabela) |
| **B. Explorador por ativo** | Ilustração de uma planta industrial (tanques, tubulações, vasos de pressão, estruturas, soldas, laboratório) com **pontos clicáveis**; cada ativo mostra os serviços que se aplicam a ele (inspeção, ensaios não destrutivos, integridade, metrologia…) e muda conforme o setor escolhido | **Alto** — é literalmente um "mapa" | Alta | **Alto** (ilustração por setor) | Exige lista equivalente |
| **C. Ciclo de vida do ativo** | Linha do tempo: projeto → fabricação → montagem/comissionamento → operação/manutenção → extensão de vida → descomissionamento; em cada etapa, os serviços do ISQ | Médio-alto | Alta | Médio | Boa |
| **D. Buscador facetado** | Filtros por setor, tipo de serviço e norma | Baixo | Média | Médio | Boa |

**Recomendação:** **B como vitrine** (é o que melhor traduz "engenharia integrada" e prende a atenção, no espírito das referências) e **A como índice completo** ("ver todas as soluções"), as duas alimentadas pela mesma taxonomia. Se não houver orçamento de ilustração, **C** é a alternativa mais barata que mantém a narrativa de *one-stop shop*. A escolha é da equipe de design e produto.

### 4.1 Modelo de dados da taxonomia canônica

```ts
type Setor = {
  id: string;                         // "oleo-e-gas"
  nome: Record<Locale, string>;
  resumo: Record<Locale, string>;
  imagem?: string;
};

type LinhaDeServico = {
  id: string;                         // "inspecao", "ensaios", "metrologia"…
  nome: Record<Locale, string>;
};

type Servico = {
  id: string;                         // "ensaios-nao-destrutivos"
  linha: LinhaDeServico["id"];
  nome: Record<Locale, string>;
  resumo: Record<Locale, string>;
  setores: Setor["id"][];
  ativos?: Ativo["id"][];             // para o explorador por ativo
  normas?: string[];                  // ex.: "NR-13", "ABNT NBR…"
  url: string;                        // página do serviço (mantém as URLs do site atual quando possível)
};

type Ativo = {
  id: string;                         // "vaso-de-pressao"
  nome: Record<Locale, string>;
  ponto: { x: number; y: number };    // posição na ilustração (%)
};
```

## 5. O que pedir antes do desenho final

1. Lista oficial de unidades (com coordenadas, contatos e serviços por unidade).
2. Fotos reais de cada unidade.
3. Escopo: só Brasil ou Brasil + Grupo no mundo? Quais países (9 ou 12)?
4. Estados onde o ISQ Brasil já atuou (para "onde atuamos"), se for usar a camada.
5. **Taxonomia canônica** de setores × linhas de serviço × serviços (+ ativos, se o conceito B for escolhido).
6. E-mail de destino dos leads por unidade.

## 6. Próximos passos técnicos possíveis antes do Figma

- **Spike do mapa:** gerar o SVG do Brasil (IBGE) e do mundo (Natural Earth) no servidor, medir o peso final e validar a projeção dos pontos — sem visual definitivo.
- **Esqueleto dos dados:** criar os tipos acima e preencher com as duas unidades e os países já conhecidos, marcando o que falta confirmar.
- **Roteamento do contato por unidade:** desenhar o contrato do formulário (unidade/serviço → destino no Ploomes), já que hoje o envio é simulado.
