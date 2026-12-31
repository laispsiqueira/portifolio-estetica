# Estrutura Base e Padrão de Desenvolvimento (Template Multinicho)

Documento genérico de arquitetura, design system, componentes, contratos de dados e padrões de qualidade para replicar este modelo de site editorial de alta conversão em qualquer nicho de serviço ou produto consultivo (saúde, arquitetura, odontologia, bem estar, consultoria, advocacia, design de interiores, cursos, oficinas especializadas, entre outros).

---

## 1. Visão Geral da Arquitetura

O modelo combina três camadas em uma única página fluida (SPA):

1. **Narrativa editorial de confiança**: apresenta posicionamento, prova visual interativa e filosofia de trabalho antes ou junto à oferta.
2. **Exploração guiada e catálogo consultivo**: permite pesquisar, filtrar, inspecionar detalhes sem sair da página e montar uma lista/sacola de interesse com envio pronto ao WhatsApp.
3. **Inteligência local discreta**: registra jornada, cliques, tempo por seção e mapa de calor exclusivamente no navegador do visitante (`localStorage`), acessível apenas por atalho oculto ou link discreto no rodapé.

### Stack Técnica Recomendada

* **Core**: React 19 + TypeScript (tipagem estrita, `tsc --noEmit`)
* **Build**: Vite
* **Estilização**: Tailwind CSS v4 com tokens semânticos em `@theme` no CSS global (sem arquivos CSS paralelos e sem estilos inline desnecessários)
* **Ícones**: `lucide-react` com espessura de traço consistente (`1.5` a `1.8`)
* **Persistência local**: `localStorage` para sacola e telemetria interna de jornada/heatmap (sem backend obrigatório para sites institucionais/consultivos)

---

## 2. Estrutura de Pastas e Separação de Responsabilidades

```text
/
├── index.html                      # Idioma, SEO básico, OpenGraph, Twitter Card e fontes
├── package.json                    # Scripts (dev, build, lint) e dependências
├── COPY_COMPLETA.md                # Fonte única da copy da página (revisável fora do código)
├── ESTRUTURA_TEMPLATE_BASE.md      # Este guia genérico de arquitetura
└── src/
    ├── index.css                   # Tokens @theme, base acessível, animações leves
    ├── main.tsx                    # Ponto de entrada React
    ├── App.tsx                     # Orquestrador de estado global, gavetas, toast e atalho oculto
    ├── types/
    │   └── domain.ts               # Contratos TypeScript (ex.: OfferItem, CaseStudy, Quiz, Unit, Journey)
    ├── data/
    │   └── siteData.ts             # Todos os dados, copy parametrizada, URLs de mídia e helpers (BRL, WhatsApp)
    ├── hooks/
    │   └── useJourneyTracker.ts    # Rastreamento local de cliques, atenção, rolagem, tempo e eventos
    ├── assets/
    │   └── images/                 # Ativos locais otimizados com direção visual coesa
    └── components/
        ├── Header.tsx              # Topo fixo, âncoras diretas, menu mobile e botão de sacola
        ├── HeroSection.tsx         # Abertura de alto impacto com CTA primário e secundário
        ├── BeforeAfterSection.tsx  # Comparador visual interativo com abas e narrativa técnica
        ├── PhilosophySection.tsx   # Seção profunda (fundo escuro) de manifesto/pilares
        ├── CatalogSection.tsx      # Grade uniforme com filtros, busca, ordenação e cards encorpados
        ├── QuizSection.tsx         # Diagnóstico interativo em etapas com recomendação ponderada
        ├── LocationsSection.tsx    # Mapa vetorial esquemático + cartão de endereço e rota
        ├── Footer.tsx              # Rodapé profundo, navegação, endereço, crédito e link interno
        ├── ItemDrawer.tsx          # Gaveta lateral de detalhes completos e seletor de quantidade
        ├── BagDrawer.tsx           # Gaveta da sacola com formulário opcional, prévia e envio ao WhatsApp
        ├── WhatsAppFloat.tsx       # Atalho flutuante discreto com tópicos rápidos
        ├── SafeImage.tsx           # Imagem com fallback tipográfico elegante caso falhe o carregamento
        ├── HeatmapOverlay.tsx      # Camada canvas de mapa de calor + ordem de cliques + linha de rolagem
        └── HeatmapPanel.tsx        # Painel oculto de métricas, gráfico de rolagem, trilha e exportação JSON
```

**Regra de ouro**: nenhum componente de interface deve espalhar dados de negócio ou textos longos fora de `src/data/siteData.ts`. Trocar o nicho deve exigir basicamente reescrever `siteData.ts`, atualizar `index.html`, ajustar tokens de cor em `src/index.css` e substituir as imagens.

---

## 3. Fluxo de Seções e Propósito de Conversão

A ordem abaixo cria um funil progressivo da confiança até a ação:

| Ordem | ID da Âncora | Componente | Papel na Jornada | Tom de Fundo Recomendado |
| :--- | :--- | :--- | :--- | :--- |
| 0 | (fixo) | `Header` | Orientação rápida + acesso à sacola | Neutro médio translúcido (`--color-header`) |
| 1 | `#inicio` | `HeroSection` | Proposta de valor imediata + 2 CTAs (guiado e direto) | Base principal (`--color-canvas`) |
| 2 | `#resultados` | `BeforeAfterSection` | Prova visual tangível com controle pelo usuário | Tom de apoio (`--color-sand`) |
| 3 | `#filosofia` | `PhilosophySection` | Posicionamento de valor e diferenciação antes do preço | Profundo (`--color-deep`) |
| 4 | `#catalogo` | `CatalogSection` | Transparência de escopo, tempo e preço de referência | Base principal (`--color-canvas`) com cards encorpados (`--color-card`) |
| 5 | `#quiz` | `QuizSection` | Captura de indecisos com curadoria personalizada | Tom médio suave (`--color-section-accent`) com card profundo (`--color-deep-card`) |
| 6 | `#unidades` | `LocationsSection` | Redução de atrito geográfico e agendamento direto | Base principal (`--color-canvas`) com blocos em `--color-sand` |
| 7 | (final) | `Footer` | Síntese institucional, navegação, endereço e painel interno | Profundo de fechamento (`--color-footer`) |

### Adaptação das âncoras por nicho

| Nicho | `#resultados` | `#filosofia` | `#catalogo` | `#quiz` | `#unidades` |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Clínica / Estética | Resultados / Transformações | Filosofia | Catálogo / Procedimentos | Quiz de cuidados | Unidades / Localização |
| Arquitetura / Interiores | Projetos / Antes e Depois | Conceito | Serviços / Escopos | Qual estilo combina? | Estúdio |
| Odontologia | Casos / Sorrisos | Abordagem | Tratamentos | Avaliação guiada | Consultório |
| Marcenaria / Móveis | Obras / Ambientes | Processo | Linhas / Peças | Monte seu ambiente | Showroom |
| Consultoria / Advocacia | Cases / Impacto | Método | Soluções | Diagnóstico rápido | Escritório |

---

## 4. Sistema de Design (Tokens e Hierarquia)

### 4.1. Paleta Semântica (Independente do Nicho)

Evite cores soltas pelos componentes. Defina 15 a 17 tokens semânticos em `@theme` no `src/index.css`:

```css
@theme {
  /* Tipografia */
  --font-display: "Fonte Serifada Editorial", Georgia, serif;
  --font-sans: "Fonte Sans Geométrica ou Humanista", system-ui, sans-serif;
  --font-mono: "Fonte Monoespaçada", ui-monospace, monospace;

  /* Superfícies claras e médias (evitar branco puro clínico) */
  --color-canvas: #E6DDD5;       /* Fundo principal das seções */
  --color-sand: #D8CCC2;         /* Fundo alternado, painéis de apoio, rodapés de gaveta */
  --color-stone: #CBBAB4;        /* Molduras de imagem, trilhos de gráfico, divisórias internas */
  --color-card: #D7C7C4;         /* Superfície encorpada para cards do catálogo */
  --color-section-soft: #D6C6C6; /* Fundo de seção de destaque suave (ex.: quiz) */
  --color-hairline: #BFAEA8;     /* Bordas finas de 1px */

  /* Texto sobre superfícies claras e médias */
  --color-ink: #2B1F23;          /* Títulos e texto principal */
  --color-muted: #554448;        /* Parágrafos e descrições */
  --color-subtle: #6B585E;       /* Legendas, notas de rodapé e placeholders */

  /* Marca e ação primária */
  --color-accent: #5E3A47;       /* Botão principal, aba ativa, barras de progresso */
  --color-accent-hover: #4A2D37;
  --color-accent-soft: #8A6471;  /* Marcadores, ícones sutis e bordas de link */

  /* Seções profundas (ritmo visual e sofisticação) */
  --color-deep: #312328;         /* Seção de filosofia/manifesto */
  --color-deep-card: #34242A;    /* Card interativo do quiz */
  --color-footer: #2A1E22;       /* Rodapé */

  /* Canal de conversão direta */
  --color-whatsapp: #2C624A;
  --color-whatsapp-hover: #234F3C;
}
```

### 4.2. Regras de Contraste e Ritmo de Profundidade

* **Alternância obrigatória de fundo**: duas seções vizinhas nunca compartilham exatamente o mesmo fundo sem um divisor claro (`border-t` ou transição claro/médio/profundo).
* **Cards encorpados**: quando a seção for clara ou média, os cards podem subir um nível de saturação/peso (como `--color-card`) ou inverter para superfície profunda (como `--color-deep-card`) nos fluxos interativos principais.
* **Texto sobre fundo profundo**: usar off-white quente (`#EFE6E0` ou `#F3ECE7`) para títulos e texto principal, e tom acinzentado harmônico (`#C9B6BA`) para subtítulos, garantindo contraste confortável.
* **WhatsApp harmonizado**: evitar o verde neon padrão. Use um verde esmeralda fechado que converse com paletas sofisticadas (`#2C624A` / `#234F3C`).

### 4.3. Tipografia (3 Papéis Claros)

1. **`font-display` (Serifada editorial)**: reservada para logotipo, `h1`, `h2`, títulos de gavetas e destaques numéricos grandes. Use `text-wrap: balance` em títulos (`h1, h2, h3`) e `leading` justo (`1.08` a `1.15`).
2. **`font-sans` (Legibilidade)**: parágrafos (`max-w-[54ch]` para não esticar demais a leitura), botões, navegação e labels.
3. **`font-mono` + `tabular-nums` (Precisão)**: preços, duração, telefone, percentuais de progresso, índices (`01`, `02`, `03`) e timestamps. Evita tremor horizontal quando números mudam.

### 4.4. Disciplina Visual Anti Poluição

* **Sem badges ou pílulas decorativas em excesso**: metadados estáticos (categoria, duração, cidade) usam texto simples separado por ponto médio (`·`).
* **Sem barras laterais grossas coloridas** ou cabeçalhos com símbolos artificiais (`//`, pontos pulsantes).
* **Bordas finas (`1px`) em vez de sombras pesadas**: profundidade nasce da diferença entre superfícies e hairlines, não de `shadow-xl` espalhado.
* **Cantos discretos (`rounded-sm`)**: sensação arquitetônica e editorial em botões, cards e campos. Exceção pontual: botão flutuante do WhatsApp e marcadores circulares.
* **Animações leves (apenas `opacity` e `transform`)**: `softReveal` (260ms) e `drawerSlideIn` (220ms), sempre respeitando `@media (prefers-reduced-motion: reduce)`.

---

## 5. Especificação dos Componentes Interativos

### 5.1. `Header`
* Fixo no topo (`sticky top-0 z-40`), altura confortável (`h-16 md:h-20`), borda inferior fina.
* Máximo de 5 links principais em linha (`whitespace-nowrap shrink-0`).
* Botão da **Sacola** com contador numérico visível (`tabular-nums`).
* Menu mobile colapsável com fechamento automático ao clicar em uma âncora.

### 5.2. `HeroSection`
* Grid assimétrico em 12 colunas (`lg:col-span-6` texto / `lg:col-span-6` ou `7/5` mídia).
* Elementos essenciais acima da dobra:
  * Sobretítulo curto de contexto
  * `h1` claro e direto (até 10 palavras)
  * Subtítulo de 1 a 2 frases explicando o diferencial
  * CTA primário (leva ao diagnóstico/quiz) + link secundário com borda inferior (leva ao catálogo)
  * Fotografia editorial em proporção consistente com moldura fina

### 5.3. `BeforeAfterSection` (Comparador Interativo)
* Abas horizontais para alternar entre 2 ou 3 estudos de caso.
* Área de comparação com duas camadas sobrepostas (`clip-path: inset(...)`) controladas por um `<input type="range">` invisível (`slider-range-overlay`) de alvo generoso (`44px`), garantindo suporte nativo a mouse, toque e teclado.
* Cartão lateral de narrativa contendo: queixa/desafio, solução aplicada, prazo/tempo, observações em lista e dois botões (`Detalhes` e `Adicionar à sacola`).
* Registro discreto no tracker ao mover o slider (com debounce para não inundar o log) e ao trocar de caso.

### 5.4. `PhilosophySection`
* Fundo profundo (`--color-deep`) para criar pausa respiratória na rolagem.
* Foto vertical/editorial de um lado e 3 a 4 princípios numerados (`01`, `02`, `03`) separados por linhas finas do outro.
* Evitar caixas aninhadas: o ritmo vem da tipografia e dos divisores horizontais.

### 5.5. `CatalogSection`
* Cabeçalho com contador dinâmico de itens filtrados.
* Barra de controles em linha única no desktop:
  * Abas de categoria (`role="tablist"`, `aria-selected`)
  * Busca por texto livre (com botão limpar `X`)
  * Ordenação (`destaques`, `menor-preco`, `maior-preco`, `duracao`)
* Grade responsiva uniforme (`grid-cols-1 md:grid-cols-2 lg:grid-cols-3`).
* Estrutura fixa de cada card (`flex flex-col` para alinhar preços na mesma linha base):
  1. Imagem `aspect-[4/3]` com zoom sutil no hover (`scale-[1.02]`)
  2. Metadado curto (`Categoria · Duração`)
  3. Título clicável (abre `ItemDrawer`)
  4. Descrição curta (`flex-1`)
  5. Rodapé com linha divisória: preço + unidade à esquerda; botões `Detalhes` e `Adicionar` (que muda para `Na sacola (N)`) à direita.
* Estado vazio amigável com botão `Limpar filtros`.

### 5.6. `QuizSection` (Recomendação Ponderada)
* Coluna esquerda fixa de explicação + barra fina de progresso percentual + botão `Refazer quiz` ao concluir.
* Coluna direita em card profundo (`--color-deep-card`):
  * 3 a 5 perguntas de escolha única (`grid-cols-1 sm:grid-cols-2`).
  * Cada opção carrega um mapa de pesos (`weights: Record<itemId, number>`).
  * Avanço automático suave (160ms) ao selecionar + controles `Voltar` / `Próxima pergunta`.
  * Tela de resultado ranqueando os **Top 3 itens** por soma de pesos, exibindo justificativa personalizada baseada na resposta principal do usuário.
  * Ações finais: `Enviar resultado ao WhatsApp` (mensagem pronta com perfil + sugestões) e `Adicionar os 3 à sacola`.

### 5.7. `LocationsSection`
* Alternativa elegante sem depender de chave paga de mapas: mapa esquemático vetorial (`<svg viewBox="0 0 760 440">`) estilizado com os mesmos tokens da paleta (quadras, praças, vias principais, nome do bairro e pino da marca).
* Cartão lateral de detalhes contendo: cidade/estado, nome do espaço, breve atmosfera, endereço completo e botões `Agendar` (WhatsApp com mensagem contextual) + `Ver rota` (link externo ao Google Maps).
* Fácil expansão para múltiplas unidades adicionando um seletor de abas acima do mapa quando houver mais de um endereço.

### 5.8. `ItemDrawer` e `BagDrawer` (Gavetas Laterais)
* Fechamento com tecla `Escape`, clique no backdrop escurecido e botão `X`.
* Roles acessíveis (`role="dialog"`, `aria-modal="true"`, `aria-labelledby`).
* **`ItemDrawer`**: imagem `16:10`, preço unitário, descrição completa, faixa de 3 especificações (ex.: duração, sessões/prazo, recuperação/suporte), listas de indicações, etapas do atendimento e cuidados pós. Rodapé fixo com stepper de quantidade (`-` / `+`), subtotal dinâmico, botão `Adicionar à sacola` e link direto `Dúvida no WhatsApp`.
* **`BagDrawer`**: lista de itens com ajuste de quantidade e remoção, campos opcionais (nome e observações/preferência de horário), **prévia editável/visual da mensagem**, botão `Copiar` com feedback visual, estimativa total, CTA principal `Enviar sacola pelo WhatsApp` e `Limpar sacola`.

### 5.9. `WhatsAppFloat`
* Posicionado no canto inferior direito (`fixed bottom-4 right-4 md:bottom-6 md:right-6`), ocultado automaticamente quando o painel interno de heatmap estiver aberto.
* Ao clicar, abre popover compacto com 3 tópicos rápidos que montam mensagens prontas e contextualizadas.
* Deve carregar `data-heatmap-ignore="true"` para não poluir métricas.

### 5.10. Sistema Oculto de Jornada e Mapa de Calor (`useJourneyTracker` + `HeatmapOverlay` + `HeatmapPanel`)
* Armazenamento 100% local (`localStorage`) com limites de segurança (`MAX_POINTS = 900`, `MAX_EVENTS = 140`).
* Coleta automática:
  * Cliques (coordenada normalizada `xRatio` e `yRatio` para funcionar em qualquer largura de tela)
  * Pontos de atenção/movimento do mouse (com throttle de `380ms`)
  * Profundidade máxima de rolagem e distribuição em 10 faixas (`scrollBuckets`)
  * Tempo de permanência por seção (`IntersectionObserver` + contador de 1s apenas quando a aba está visível)
  * Eventos semânticos de negócio (filtro, busca, slider, etapas do quiz, abertura de item, sacola, WhatsApp)
* Atributo `data-heatmap-ignore="true"` em todos os elementos de sistema (toast, WhatsApp flutuante, overlay, painel e botão do rodapé).
* Abertura discreta via atalho `Ctrl+Shift+H` / `Cmd+Shift+H` ou link `Painel interno` no rodapé.
* Recursos do painel: alternar visualização na página, filtrar camada (`Ambos`, `Cliques`, `Atenção`), numerar sequência dos cliques, pausar/retomar coleta, ver KPIs, gráfico de tempo por seção, gráfico de rolagem, linha do tempo recente, **exportar JSON** e limpeza com confirmação em dois passos.

---

## 6. Contratos de Dados Genéricos (`src/types/domain.ts`)

Use estas interfaces base ao adaptar para qualquer nicho:

```ts
export type OfferCategory = 'todos' | 'categoria_a' | 'categoria_b' | 'categoria_c' | 'categoria_d';

export interface OfferItem {
  id: string;
  name: string;
  category: Exclude<OfferCategory, 'todos'>;
  categoryLabel: string;
  shortDescription: string;
  fullDescription: string;
  indications: string[];      // "Para quem faz sentido"
  steps: string[];            // "Como funciona"
  postCare: string[];         // "Cuidados / Manutenção / Garantias"
  price: number;
  priceUnit: string;          // ex.: "por sessão", "por projeto", "a partir de"
  durationMin: number;        // pode ser adaptado para prazo (dias/horas)
  sessionsRecommended: string;
  recovery: string;           // pode ser adaptado para "Complexidade" ou "Suporte"
  image: string;
  imagePosition?: string;
  featured?: boolean;
  subtleTag?: string;
  focusAreas: string[];
  complaintTags: string[];
}

export interface CaseStudy {
  id: string;
  indexLabel: string;
  title: string;
  complaint: string;
  protocolName: string;
  relatedItemId: string;
  timeframe: string;
  description: string;
  image: string;
  imageAlt: string;
  beforeFilter: string;
  afterFilter: string;
  afterOverlayTint: string;
  focusHighlight: string;
  observations: string[];
}

export interface QuizOption {
  id: string;
  label: string;
  detail: string;
  weights: Record<string, number>;
}

export interface QuizQuestion {
  id: string;
  stepLabel: string;
  prompt: string;
  helper: string;
  options: QuizOption[];
}

export interface BusinessLocation {
  id: string;
  name: string;
  neighborhood: string;
  address: string;
  complement: string;
  cityState: string;
  postalCode: string;
  phoneDisplay: string;
  whatsappDigits: string;
  atmosphere: string;
  mapsUrl: string;
  mapPin: { x: number; y: number };
}

export interface BagItem {
  itemId: string;
  quantity: number;
}
```

### Funções Utilitárias Recomendadas em `src/data/siteData.ts`

```ts
export function formatCurrencyBRL(value: number): string {
  return value.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  });
}

export function buildWhatsAppUrl(message: string, phoneDigits = DEFAULT_WHATSAPP_DIGITS): string {
  return `https://wa.me/${phoneDigits}?text=${encodeURIComponent(message)}`;
}
```

---

## 7. Direção de Copywriting e Tom de Voz

* **Clareza humana antes de jargão técnico**: explique o benefício em linguagem simples antes de citar termos de especialidade.
* **Pontuação limpa**: defina um padrão editorial consistente (por exemplo, evitar travessões excessivos e priorizar frases curtas e diretas).
* **Microcopy transparente**: em estimativas de preço, sempre sinalizar que valores são referências sujeitas à avaliação ou escopo final, e que nenhum pagamento ocorre no envio ao WhatsApp.
* **Arquivo espelho `COPY_COMPLETA.md`**: mantenha toda a copy consolidada em um Markdown na raiz para facilitar revisões de cliente/redação sem mexer diretamente em TSX.

---

## 8. Checklist de Qualidade Antes de Publicar

### Arquitetura e Código
* [ ] Todos os dados e textos estruturados centralizados em `src/data/siteData.ts`.
* [ ] `index.html` sincronizado com `lang="pt-BR"`, `<title>`, `meta description`, `og:title`, `og:description` e `twitter:card`.
* [ ] Nenhum `window.alert`, `window.confirm` ou `window.open` intrusivo. Confirmações e feedbacks usam toast acessível (`role="status"`, `aria-live="polite"`) ou confirmação inline.
* [ ] Build limpo (`npm run build`) e checagem de tipos sem erros (`npm run lint` / `tsc --noEmit`).

### Experiência e Acessibilidade
* [ ] Foco visível coerente com a cor primária (`:focus-visible`).
* [ ] Gavetas fecham com `Escape` e clique fora, com `aria-modal="true"`.
* [ ] `prefers-reduced-motion` respeitado no CSS global.
* [ ] Imagens usam `SafeImage` com fallback coeso e `referrerPolicy="no-referrer"` + `loading="lazy"` (exceto a imagem hero acima da dobra quando apropriado).
* [ ] Contraste legível em seções claras, médias, cards encorpados e seções profundas.
* [ ] Nenhum elemento quebra em mobile (`360px`), tablet (`768px`) ou desktop (`1200px+`).

### Conversão e Mensuração
* [ ] Todos os botões de WhatsApp usam `buildWhatsAppUrl` com mensagens contextualizadas (hero/atalho, item, quiz, sacola e localização).
* [ ] `data-heatmap-ignore="true"` aplicado em `WhatsAppFloat`, toast, `HeatmapOverlay`, `HeatmapPanel` e botão `Painel interno`.
* [ ] Chaves de `localStorage` versionadas com o prefixo do cliente (ex.: `cliente_bag_v1`, `cliente_journey_heatmap_v1`) para evitar conflito entre projetos.

---

## 9. Roteiro Rápido Para Replicar em um Novo Nicho

1. **Definir identidade**: nome da marca, cidade/endereço, telefone/WhatsApp e 3 a 5 categorias principais do catálogo.
2. **Definir paleta e tipografia**: substituir os tokens `@theme` em `src/index.css` e o par de fontes (serifada editorial + sans limpa + mono) em `index.html`.
3. **Produzir/selecionar mídia coesa**: 1 imagem hero, 2 a 3 retratos/ambientes para o comparador, 1 foto vertical de atmosfera para filosofia, 1 imagem por item ou família do catálogo e 1 imagem de espaço (se aplicável), mantendo mesma temperatura de cor e iluminação.
4. **Escrever e aprovar `COPY_COMPLETA.md`**: validar headline, filosofia, descrições do catálogo, perguntas do quiz e rodapé antes de preencher o código.
5. **Preencher `src/data/siteData.ts`**: popular itens, estudos de caso, matriz de pesos do quiz, endereços e lista `TRACKED_SECTIONS`.
6. **Ajustar mapa vetorial (opcional)**: redesenhar as vias principais, bairro e pino em `LocationsSection.tsx` para refletir o endereço real do cliente.
7. **Renomear chaves locais e arquivo de exportação**: atualizar `BAG_STORAGE_KEY`, `STORAGE_KEY` e o nome do arquivo `.json` exportado em `useJourneyTracker.ts`.
8. **Rodar checklist de qualidade**: validar responsividade, todos os links de WhatsApp, build e checagem de tipos.
