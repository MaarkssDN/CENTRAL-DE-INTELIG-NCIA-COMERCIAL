# MANUAL MESTRE DE IDENTIDADE VISUAL — BIRTH HUB 360°
## Sistema Operacional de Revenue Intelligence & Automação Comercial 360°

**Data de Consolidação:** 10 de novembro de 2026  
**Classificação:** Especificação Técnica Universal e Canônica de Identidade Visual, Design System, Motion & Engenharia Front-end  
**Autoridade e Precedência:** Agente 11 (Marca e Ativos Institucionais) & Agente 03 (Design System & Acessibilidade)  
**Fontes Oficiais Consolidadas:** `BRANDBOOK-OFICIAL-BIRTH-HUB-360.html`, `MANUAL-DE-IDENTIDADE-VISUAL.html`, `MANUAL-DE-IDENTIDADE-DO-PRODUTO.html`, `CATALOGO-DE-COMPONENTES.html`, `GUIA-MESTRE-PERSONAGENS-BIRTH-HUB-360.md`, `AUDITORIA-COMPLETA-BIRTH-HUB-360.html`, `birthhub360/tokens/` e `src/lib/motion.ts`.

---

## SUMÁRIO EXECUTIVO E REGRA DE OURO

> [!IMPORTANT]
> **REGRA DE OURO DE FIDELIDADE VISUAL:**  
> **NÃO REINVENTAR, NÃO REDESENHAR, NÃO SUBSTITUIR E NÃO DESCARACTERIZAR A IDENTIDADE VISUAL ORIGINAL.**  
> Toda especificação deste documento é baseada em evidências reais extraídas dos artefatos oficiais aprovados. Este documento é totalmente autossuficiente e portável: permite a reconstrução idêntica de qualquer interface do ecossistema Birth Hub 360° (Web, Mobile, SaaS, Landing, Login, Apresentações) em qualquer tecnologia ou framework (React, Vue, Svelte, Flutter, SwiftUI, HTML/CSS puro).

---

## CAPÍTULO 01 — FUNDAMENTOS DA IDENTIDADE DA MARCA

### 1.1 Nome Oficial e Grafia Correta
- **Nome Oficial Primário:** `Birth Hub 360°` (com espaço entre as palavras, 'H' maiúsculo e símbolo de grau `°` sobrescrito ao final).
- **Variação Textual Admitida:** `Birth Hub 360` (em ambientes onde caracteres especiais são restritos por codificação ASCII).
- **Wordmark Institucional:** `BIRTH HUB 360°` (em caixa alta, tipografia Sora com tracking `-0.02em`, sendo `BIRTH HUB` em gradiente ouro metálico ou branco neon e `360°` em Azul Neon `#00D4FF`).
- **Nomes Proibidos:** "BirthHub" (junto sem espaço), "Birthub360" (sem espaço e sem 'h' intermediário), "360 Hub", "Birth CRM".

### 1.2 Tagline e Posicionamento Institucional
- **Tagline Oficial:** *"Sistema Operacional de Revenue Intelligence"* (ou *"A Central de Comando 360° do seu Ciclo de Receita"*).
- **Proposta de Valor:** Orquestração omnicanal, inteligência de pipeline de vendas, previsibilidade preditiva de receita e governança através de agentes autônomos sintéticos.

### 1.3 Personalidade e Atributos da Marca
- **Cibernética de Luxo:** Precisão cirúrgica de alta relojoaria combinada à estética de ficção científica funcional (Neon Cyberpunk refinado).
- **Rigor Métrico:** Nenhum dado é alegórico; toda métrica é tabular e monospaçada (IBM Plex Mono).
- **Expressividade Sintética:** Bots representados por entidades geométricas puras ("Dots não-humanos"), sem figuras antropomórficas ou ilustrações caricatas.
- **Profundidade Cósmica:** Superfícies escuras profundas com halos luminosos difusos, desfoques de vidro (*glassmorphism*) e anéis de órbita concêntricos.

---

## CAPÍTULO 02 — SISTEMA OFICIAL DE CORES

### 2.1 Cores Primárias de Marca (Tríade Neon Canônica)

| Nome Semântico | Token CSS | HEX Oficial | RGB | HSL | Função & Contexto de Uso |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Azul Neon (Neon Blue / Cyan)** | `--palette-neon-blue`<br>`--color-brand-primary` | `#00D4FF` | `rgb(0, 212, 255)` | `hsl(190, 100%, 50%)` | Cor mestre de tecnologia, foco, anel orbital exterior, links ativos, halo primário e botões secundários. |
| **Rosa Neon (Neon Pink / Magenta)** | `--palette-neon-pink`<br>`--color-brand-secondary` | `#FF2D9B` | `rgb(255, 45, 155)` | `hsl(329, 100%, 59%)` | Energia disruptiva, conversão máxima, início do gradiente CTA, destaques quentes e microinterações. |
| **Dourado Neon (Neon Gold / Ouro)** | `--palette-neon-gold`<br>`--color-brand-accent` | `#FFC107` | `rgb(255, 193, 7)` | `hsl(45, 100%, 51%)` | Prosperidade, metas atingidas, anel pontilhado externo do emblema, linha equatorial e KPIs de receita. |

### 2.2 Superfícies e Fundos — Dark Mode (Tema Nativo do Produto)

| Nome Semântico | Token CSS | HEX / Valor | RGB | Função & Aplicação |
| :--- | :--- | :--- | :--- | :--- |
| **Preto Neon (Canvas Bg)** | `--palette-neon-black`<br>`--color-background` | `#0D0D0D` | `rgb(13, 13, 13)` | Fundo geral da aplicação, viewport principal e núcleo profundo do logotipo. |
| **Superfície Card (Card Surface)** | `--palette-neon-card`<br>`--color-surface` | `#14141A` | `rgb(20, 20, 26)` | Cartões Bento, cards de métricas, painéis operacionais e modais. |
| **Superfície Elevada (Surface 2)** | `--palette-surface2`<br>`--color-surface-elevated`| `#1C1C24` | `rgb(28, 28, 36)` | Headers, barras de navegação flutuantes, popovers e gavetas. |
| **Superfície Nível 3 (Surface 3)** | `--palette-surface3` | `#252530` | `rgb(37, 37, 48)` | Subpainéis, campos de input inativos e divisões internas. |
| **Superfície Hover** | `--palette-surface-hover`<br>`--color-surface-hover` | `#252532` | `rgb(37, 37, 50)` | Estado de hover em itens de menu, linhas de tabela e cards interativos. |
| **Fundo de Código / Monospace** | `--palette-code-bg` | `#09090D` | `rgb(9, 9, 13)` | Blocos de código, telemetria, logs de agentes e payload viewers. |

### 2.3 Tipografia e Textos — Dark Mode

| Nome Semântico | Token CSS | HEX Oficial | Finalidade |
| :--- | :--- | :--- | :--- |
| **Branco Neon (Text Primary)** | `--palette-neon-white`<br>`--color-text-primary` | `#F8F9FF` | Texto de máxima legibilidade, títulos neutros, monograma "B" do logotipo e valores de KPIs. |
| **Texto Secundário (Muted)** | `--palette-muted`<br>`--color-text-secondary` | `#9EADC8` | Rótulos de formulário, subtítulos secundários, metadados e headers de tabela. |
| **Texto Muted Sutil** | `--palette-muted-subtle`<br>`--color-text-muted` | `#A1A1B5` | Descrições desabilitadas, timestamps, dicas e separadores inativos. |

### 2.4 Superfícies e Textos — Light Mode (Tema Claro de Alta Conformidade)

> [!NOTE]
> No Light Mode, para manter conformidade rigorosa com **WCAG 2.2 AA (contraste mínimo 4.5:1 para texto normal e 3:1 para títulos grandes)**, as cores neon sofreram calibração cromática sem perda da identidade:

| Nome Semântico | Token CSS | HEX / Valor | RGB | Finalidade & Contraste WCAG |
| :--- | :--- | :--- | :--- | :--- |
| **Fundo Claro (Canvas Light)** | `--palette-bg`<br>`--color-background` | `#F4F7FB` | `rgb(244, 247, 251)` | Fundo da tela em modo claro (Brandbook oficial). |
| **Superfície Branca (Surface Light)**| `--palette-surface`<br>`--color-surface` | `#FFFFFF` | `rgb(255, 255, 255)` | Fundo de cartões, formulários e modais em modo claro. |
| **Superfície 2 Clara** | `--palette-surface2`<br>`--color-surface-elevated`| `#EDF2F7` | `rgb(237, 242, 247)` | Barras laterais, cabeçalhos de tabela e tabs. |
| **Superfície 3 / Hover Claro** | `--palette-surface3`<br>`--color-surface-hover` | `#E2E8F0` | `rgb(226, 232, 240)` | Hover de linhas, botões inativos e divisórias. |
| **Texto Tinta Primário (Ink)** | `--palette-ink`<br>`--color-text-primary` | `#0F172A` | `rgb(15, 23, 42)` | Texto de leitura principal (Slate 900) — taxa de contraste > 14:1. |
| **Texto Tinta Secundário** | `--palette-muted`<br>`--color-text-secondary` | `#64748B` | `rgb(100, 116, 139)` | Labels, descrições secundárias e dados neutros. |
| **Texto Muted Sutil Claro** | `--palette-muted-subtle`<br>`--color-text-muted` | `#475569` | `rgb(71, 85, 105)` | Placeholders acessíveis e kickers. |
| **Azul Marca Calibrado** | `--palette-cyan`<br>`--color-brand-primary` | `#0284C7` | `rgb(2, 132, 199)` | Versão do Azul Neon adaptada para fundo claro (Sky 600). |
| **Rosa Marca Calibrado** | `--palette-pink`<br>`--color-brand-secondary` | `#D91B7C` | `rgb(217, 27, 124)` | Versão do Rosa Neon adaptada para fundo claro. |
| **Dourado Marca Calibrado** | `--palette-gold`<br>`--color-brand-accent` | `#D97706` | `rgb(217, 119, 6)` | Âmbar escuro calibrado para contraste em superfícies claras. |

### 2.5 Cores Semânticas de Sistema e Feedback

| Função | Token CSS | HEX Dark | HEX Light | Aplicação |
| :--- | :--- | :--- | :--- | :--- |
| **Sucesso (Success / Ok)** | `--palette-success`<br>`--color-success` | `#22C55E` | `#22C55E` | Deals ganhos, metas batidas, conexões de webhook ativas e status online. |
| **Alerta (Warning / Atenção)** | `--palette-warning`<br>`--color-warning` | `#FFC107` | `#D97706` | Prazos expirando, SLAs em risco e transações pendentes de aprovação. |
| **Perigo (Danger / Crítico)** | `--palette-danger`<br>`--color-danger` | `#EF4444` | `#DC2626` | Oportunidades perdidas, falhas de API, exclusões e acessos negados. |
| **Informativo (Info)** | `--palette-info`<br>`--color-info` | `#3B82F6` | `#2563EB` | Notificações de sistema, dicas e sincronizações em andamento. |
| **Íris (Inteligência & IA)** | `--palette-iris`<br>`--color-heading-iris` | `#8B7DFF` | `#6366F1` | Agentes autônomos, copiloto de receita e processamento neural. |

### 2.6 Sistema de Gradientes Oficiais

```css
/* 1. Gradiente Principal de Marca (Brand Core Gradient) */
--grad-brand: linear-gradient(135deg, #00D4FF 0%, #FF2D9B 50%, #FFC107 100%);

/* 2. Gradiente de Alta Conversão (CTA Action Gradient) */
--grad-cta: linear-gradient(135deg, #FF2D9B 0%, #00D4FF 100%);

/* 3. Gradiente Vancouver (Orquestração & Estratégia) */
--grad-vancouver: linear-gradient(135deg, #0EA5E9 0%, #3B82F6 50%, #8B5CF6 100%);

/* 4. Gradiente de Rotação Orbital Cônica 360° */
--grad-orbit: conic-gradient(from 0deg, #FFC107, #FF2D9B, #00D4FF, #FFC107);

/* 5. Gradiente Ciano-Rosa Suave */
--grad-cyan-pink: linear-gradient(135deg, #00D4FF 0%, #FF2D9B 100%);

/* 6. Gradiente Ouro Metálico */
--grad-gold: linear-gradient(135deg, #FFC107 0%, #FF8F00 100%);

/* 7. Halo de Fundo (Backdrop Glow) */
--grad-glow: radial-gradient(circle at 50% 0%, rgba(0, 212, 255, 0.18), transparent 70%);
```

---

## CAPÍTULO 03 — SISTEMA TIPOGRÁFICO

### 3.1 A Trinca Tipográfica Oficial (Tríade Inegociável)

A identidade visual do Birth Hub 360° é sustentada exclusivamente por **três famílias tipográficas**, cada uma com atribuição funcional estrita. O uso de qualquer outra fonte (Roboto, Open Sans, Helvetica, Poppins, etc.) constitui violação direta de governança:

```mermaid
flowchart TD
    subgraph Triade["Tríade Tipográfica Oficial"]
        SORA["1. SORA (Geométrica & Display)<br/>• Títulos Heróicos, H1-H6<br/>• Kickers & Wordmark<br/>• Botões de Ação Primária"]
        INTER["2. INTER (Interface & Densidade)<br/>• OpenType: cv05, cv11, ss01<br/>• Menus, Cards, Tabelas<br/>• Formulários & Parágrafos"]
        MONO["3. IBM PLEX MONO (Métrica & Dados)<br/>• KPIs Financeiros & Moeda R$<br/>• Comandos de Agentes (Ei Orbit)<br/>• Badges de Status & Código"]
    end
```

### 3.2 O Conceito Oficial do "Toque Arredondado"
A tipografia Inter é configurada globalmente com recursos OpenType estilísticos para conferir personalidade arredondada e amigável às interfaces técnicas:
- `cv05`: Letra `l` minúscula com terminação em gancho curvo inferior (elimina ambiguidade com o número `1` e `I` maiúsculo).
- `cv11`: Letra `t` com haste curva arredondada.
- `ss01`: Pontuações, dois-pontos e pontos de exclamação desenhados em formato perfeitamente circular.
- **Regra CSS Obrigatória:** `font-feature-settings: "cv05", "cv11", "ss01";`

### 3.3 Escala Tipográfica, Pesos e Dimensões

| Nível Hierárquico | Família | Peso | Tamanho Desktop | Tamanho Mobile | Line-Height | Letter-Spacing |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Hero Display** | Sora | 800 (ExtraBold) | `56px` (`3.5rem`) | `36px` (`2.25rem`) | `1.1` (`62px`) | `-0.025em` |
| **Título H1** | Sora | 700 (Bold) | `40px` (`2.5rem`) | `28px` (`1.75rem`) | `1.2` (`48px`) | `-0.02em` |
| **Título H2** | Sora | 700 (Bold) | `32px` (`2.0rem`) | `24px` (`1.5rem`) | `1.25` (`40px`) | `-0.02em` |
| **Título H3** | Sora | 600 (SemiBold) | `24px` (`1.5rem`) | `20px` (`1.25rem`) | `1.3` (`32px`) | `-0.015em` |
| **Título H4 / Card Title** | Sora | 600 (SemiBold) | `18px` (`1.125rem`)| `16px` (`1.0rem`) | `1.4` (`26px`) | `-0.01em` |
| **Kicker / Overline** | IBM Plex Mono | 600 (SemiBold) | `12px` (`0.75rem`) | `11px` (`0.6875rem`)| `1.0` (`12px`)| `+0.08em` (UPPERCASE) |
| **Corpo Primário (Body)**| Inter | 400 (Regular) | `15px` (`0.9375rem`)| `14px` (`0.875rem`)| `1.6` (`24px`) | `-0.012em` |
| **Corpo Forte (Body Bold)**| Inter | 600 (SemiBold) | `15px` (`0.9375rem`)| `14px` (`0.875rem`)| `1.6` (`24px`) | `-0.012em` |
| **Texto Auxiliar / Caption**| Inter | 400 (Regular) | `13px` (`0.8125rem`)| `12px` (`0.75rem`) | `1.4` (`18px`) | `-0.005em` |
| **KPI Valor Heroico** | IBM Plex Mono | 700 (Bold) | `36px` (`2.25rem`) | `28px` (`1.75rem`) | `1.1` (`40px`) | `-0.02em` (Tabular) |
| **KPI Secundário / Data** | IBM Plex Mono | 600 (SemiBold) | `18px` (`1.125rem`)| `16px` (`1.0rem`) | `1.3` (`24px`) | `0.00em` (Tabular) |
| **Comando de Agente** | IBM Plex Mono | 500 (Medium) | `14px` (`0.875rem`) | `13px` (`0.8125rem`)| `1.4` (`20px`) | `+0.02em` |

### 3.4 Regra Fundamental de Títulos e Cores
> [!WARNING]
> **PROIBIÇÃO DE TÍTULOS PRETO OU BRANCO PURO EM CARDS:**  
> Títulos de cards e seções nunca utilizam `#000000` ou `#FFFFFF` puro. Eles obrigatoriamente utilizam as classes de destaque com acento de cor: `bh-heading` com `data-accent="cyan | gold | pink | iris"` no Dark Mode, ou as misturas saturadas `headingCyan`, `headingGold`, `headingPink` no Light Mode para garantir assinatura cromática de alta identificação visual.

---

## CAPÍTULO 04 — LOGOTIPOS, SÍMBOLOS E RECURSOS INSTITUCIONAIS

### 4.1 Anatomia Geométrica do Logotipo Principal

O logotipo oficial do Birth Hub 360° é composto pelo **Emblema Orbital 360°** integrado ao **Wordmark Tipográfico**:

```
+-----------------------------------------------------------------------------------+
|  [ EMBLEMA ORBITAL 360° ]             [ WORDMARK TIPOGRÁFICO ]                   |
|                                                                                   |
|         . - ~ ~ - .                                                               |
|     . '   ======   ' .                B I R T H   H U B   3 6 0 °                 |
|   /    /          \    \                                                          |
|  |    |     (B)    |    |             • Tipografia: Sora 800 (ExtraBold)          |
|   \    \          /    /              • Cores: Ouro Metálico / Branco Neon        |
|     . '   ======   ' .                • Sufixo "360°": Azul Neon #00D4FF          |
|         ' - . . - '                   • Tracking: -0.02em                         |
|                                                                                   |
|  • Aro Externo: Dourado pontilhado #FFC107                                        |
|  • Anel Orbital: 6 arcos neon contínuos                                           |
|  • Núcleo Central: Círculo Preto Neon #0D0D0D                                     |
|  • Monograma Central: Letra "B" clássica serifada em Branco Neon #F8F9FF          |
|  • Linha Equatorial: Régua de precisão dourada #FFC107 com 50% de opacidade      |
+-----------------------------------------------------------------------------------+
```

### 4.2 Código SVG Canônico do Logotipo Horizontal Completo
```xml
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 946 256" width="380" height="auto" role="img" aria-label="Birth Hub 360">
  <defs>
    <!-- Gradientes dos Arcos Orbitais do Emblema -->
    <linearGradient id="bh-o0" gradientUnits="userSpaceOnUse" x1="127.14" y1="46.00" x2="199.44" y2="87.75">
      <stop offset="0" stop-color="#00D4FF"/><stop offset="1" stop-color="#FF2D9B"/>
    </linearGradient>
    <linearGradient id="bh-o1" gradientUnits="userSpaceOnUse" x1="198.58" y1="86.26" x2="198.58" y2="169.74">
      <stop offset="0" stop-color="#FF2D9B"/><stop offset="1" stop-color="#FFC107"/>
    </linearGradient>
    <linearGradient id="bh-o2" gradientUnits="userSpaceOnUse" x1="199.44" y1="168.25" x2="127.14" y2="210.00">
      <stop offset="0" stop-color="#FFC107"/><stop offset="1" stop-color="#00D4FF"/>
    </linearGradient>
    <linearGradient id="bh-o3" gradientUnits="userSpaceOnUse" x1="128.86" y1="210.00" x2="56.56" y2="168.25">
      <stop offset="0" stop-color="#00D4FF"/><stop offset="1" stop-color="#3B82F6"/>
    </linearGradient>
    <linearGradient id="bh-o4" gradientUnits="userSpaceOnUse" x1="57.42" y1="169.74" x2="57.42" y2="86.26">
      <stop offset="0" stop-color="#3B82F6"/><stop offset="1" stop-color="#8B7DFF"/>
    </linearGradient>
    <linearGradient id="bh-o5" gradientUnits="userSpaceOnUse" x1="56.56" y1="87.75" x2="128.86" y2="46.00">
      <stop offset="0" stop-color="#8B7DFF"/><stop offset="1" stop-color="#00D4FF"/>
    </linearGradient>
    <!-- Gradiente de Barra Equatorial -->
    <linearGradient id="bh-bar" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#00D4FF"/>
      <stop offset="0.45" stop-color="#FF2D9B" stop-opacity="0.25"/>
      <stop offset="0.55" stop-color="#FFC107" stop-opacity="0.25"/>
      <stop offset="1" stop-color="#FFC107"/>
    </linearGradient>
    <!-- Brilho Superficial Sheen -->
    <radialGradient id="bh-sheen" cx="0.3" cy="0.25" r="0.55">
      <stop offset="0" stop-color="#FFFFFF" stop-opacity="0.34"/>
      <stop offset="1" stop-color="#FFFFFF" stop-opacity="0"/>
    </radialGradient>
  </defs>

  <!-- G: EMBLEMA ORBITAL -->
  <g id="bh-emblem">
    <!-- Aro Externo Pontilhado Ouro -->
    <circle cx="128.0" cy="128.0" r="118.12" fill="none" stroke="#FFC107" stroke-width="11.77" opacity="0.6" stroke-dasharray="1.44 10.93"/>
    <!-- Anel de Arcos Orbitais -->
    <g fill="none" stroke-width="16.0">
      <path stroke="url(#bh-o0)" d="M127.14 46.00 A82.0 82.0 0 0 1 199.44 87.75"/>
      <path stroke="url(#bh-o1)" d="M198.58 86.26 A82.0 82.0 0 0 1 198.58 169.74"/>
      <path stroke="url(#bh-o2)" d="M199.44 168.25 A82.0 82.0 0 0 1 127.14 210.00"/>
      <path stroke="url(#bh-o3)" d="M128.86 210.00 A82.0 82.0 0 0 1 56.56 168.25"/>
      <path stroke="url(#bh-o4)" d="M57.42 169.74 A82.0 82.0 0 0 1 57.42 86.26"/>
      <path stroke="url(#bh-o5)" d="M56.56 87.75 A82.0 82.0 0 0 1 128.86 46.00"/>
    </g>
    <!-- Núcleo e Profundidade -->
    <circle cx="128.0" cy="128.0" r="90" fill="url(#bh-sheen)"/>
    <circle cx="128.0" cy="128.0" r="74.0" fill="#0D0D0D"/>
    <circle cx="128.0" cy="128.0" r="61.5" fill="none" stroke="#FFC107" stroke-width="5.0"/>
    <!-- Linha Equatorial de Precisão -->
    <rect x="64.0" y="126.5" width="128.0" height="3.0" fill="url(#bh-bar)"/>
    <!-- Monograma Central "B" em Branco Neon -->
    <path fill="#F8F9FF" transform="matrix(0.0740 0 0 -0.0740 104.45 154.20)" d="M450.4 707Q574.2 707 627.9 670.8Q681.6 634.6 681.6 573.4Q681.6 520.8 646.8 476.7Q612 432.6 547 404.5Q482 376.4 391 370.8Q511 369.4 573.8 326.1Q636.6 282.8 636.6 218.2Q636.6 165.8 612.2 125.1Q587.8 84.4 543.2 56.4Q498.6 28.4 436 14.2Q373.4 0 297 0Q267.8 0 227.6 1.5Q187.4 3 121 3Q94.8 3 63.8 2.5Q32.8 2 3.7 1.5Q-25.4 1 -45 0L-41 20Q-7 22 12 28Q31 34 42 52Q53 70 62 106L194 602Q201.8 632.8 202.4 651.3Q203 669.8 188.5 678.5Q174 687.2 135 688L140 708Q159.6 707 188.2 706.5Q216.8 706 247.7 705.5Q278.6 705 303 705Q353.2 705 385.7 706Q418.2 707 450.4 707ZM266 359 270 376H339.2Q393.8 376 430.6 407.9Q467.4 439.8 486.2 490.8Q505 541.8 505 596.8Q505 636.6 491.5 662.3Q478 688 438.6 688Q413 688 401 674.1Q389 660.2 378 617L243 106Q238.2 86.4 235.7 67.1Q233.2 47.8 242.2 35.4Q251.2 23 278.8 23Q331.6 23 368.9 53.4Q406.2 83.8 426.6 132.9Q447 182 447 237.2Q447 270.4 437.2 297.9Q427.4 325.4 404.3 342.2Q381.2 359 341.6 359Z"/>
  </g>

  <!-- G: WORDMARK TIPOGRÁFICO SORA 800 -->
  <text x="280" y="155" font-family="'Sora', sans-serif" font-weight="800" font-size="82" fill="#F8F9FF" letter-spacing="-2">
    BIRTH HUB <tspan fill="#00D4FF">360°</tspan>
  </text>
</svg>
```

### 4.3 Proporções, Área de Proteção e Dimensões Mínimas
- **Área de Proteção Mínima (Clear Space):** A distância mínima em torno do logotipo ou do símbolo deve ser igual ao raio do núcleo central ($r = 74px$ no viewBox de 256px, equivalente a aproximadamente **30% da altura total** do logotipo). Nenhum texto, botão ou linha gráfica pode invadir essa área.
- **Tamanho Mínimo Digital (Logotipo Completo):** Largura de `140px` (altura aproximada de `38px`). Abaixo disso, o wordmark torna-se ilegível.
- **Tamanho Mínimo Digital (Emblema Isolado / Ícone):** `24x24px`. Para tamanhos menores que 32px, suprimir a régua equatorial e o pontilhado externo, mantendo apenas o anel neon e o núcleo com o "B".
- **Favicon Oficial:** `32x32px` e `64x64px` vetorial (`public/favicon.svg`), gerado diretamente do Emblema Orbital.
- **Usos Proibidos da Marca:**
  1. Nunca distorcer a proporção do círculo ou do texto (escalonamento não-uniforme).
  2. Nunca alterar a ordem dos gradientes dos arcos orbitais.
  3. Nunca substituir a tipografia Sora do wordmark por outra fonte geométrica.
  4. Nunca aplicar o logotipo sem o clear space mínimo estipulado.
  5. Nunca remover a letra "B" do núcleo central na versão oficial da marca.

---

## CAPÍTULO 05 — OS 9 PERSONAGENS & AVATARES SINTÉTICOS DOS PILARES

O ecossistema adota 9 inteligências sintéticas (Bots não-humanos) parametrizadas em SVG nativo para personificar cada capacidade da plataforma:

| ID | Nome | Pilar Arquitetural | Módulo Operacional | Arquétipo Visual | Paleta Primária | Comando de Voz | Asset Vetorial Oficial |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `orbit` | **Orbit** | Pilar 01 — Hub Comercial | CRM & Pipeline | Giroscópio Gravitacional | Dourado `#FFC107` + Azul `#00D4FF` | `"Ei Orbit"` | `/brand/characters/orbit.svg` |
| `nexus` | **Nexus** | Pilar 02 — Inteligência de Mercado | Prospecção & CNPJ | Prisma Hexagonal Facetado | Azul `#00D4FF` + Ciano `#38BDF8` | `"Ei Nexus"` | `/brand/characters/nexus.svg` |
| `aria` | **Aria** | Pilar 03 — Orquestração de Vendas | Cadência & Playbooks | Fita Harmônica de Möbius | Verde `#10B981` + Azul `#00D4FF` | `"Ei Aria"` | `/brand/characters/aria.svg` |
| `vanguard` | **Vanguard** | Pilar 04 — Performance Comercial | Dashboard & Metas | Chevron Ascendente | Rosa `#FF2D9B` + Dourado `#FFC107` | `"Ei Vanguard"`| `/brand/characters/vanguard.svg` |
| `oracle` | **Oracle** | Pilar 05 — Previsibilidade Comercial| Forecast Preditivo | Astrolábio Ocular | Púrpura `#A855F7` + Rosa `#FF2D9B`| `"Ei Oracle"` | `/brand/characters/oracle.svg` |
| `core` | **Core** | Pilar 06 — Inteligência Artificial | Copiloto & Inteligência | Orbe Neural Sináptico | Índigo `#6366F1` + Azul `#00D4FF` | `"Ei Core"` | `/brand/characters/core.svg` |
| `spark` | **Spark** | Pilar 07 — Automação & Conexão | Conectores & Webhooks | Centelha Estelar 4 Pontas | Turquesa `#14B8A6` + Lima `#D4F434`| `"Ei Spark"` | `/brand/characters/spark.svg` |
| `echo` | **Echo** | Pilar 08 — Engajamento Comercial | Voz, Telefonia & Dialer | Cápsula Ressonante | Coral `#FB7185` + Azul `#00D4FF` | `"Ei Echo"` | `/brand/characters/echo.svg` |
| `sudo` | **Sudo** | Administração & Governança | RBAC, Alçadas & Logs | Monólito Isométrico | Ardósia `#94A3B8` + Ouro `#FFC107` | `"Ei Sudo"` | `/brand/characters/sudo.svg` |

### Estados Emocionais dos Personagens (Motion Expressions)
Cada personagem suporta 6 estados nativos de animação sincronizados:
1. `idle`: Pulso suave contínuo (duração 6s, easing `ease-in-out`, opacidade de halo 0.35).
2. `listening`: Captação ativa com anéis expandidos (1.8s, escala 1.05, opacidade 0.65, cor Azul Neon).
3. `processing`: Rotação rápida com varredura espectral (1.2s `cubic-bezier(0.4, 0, 0.2, 1)`, cor Rosa Neon).
4. `speaking`: Pulso elástico das ondas equatoriais com síntese de voz (2s, escala 1.04).
5. `success`: Flash de confirmação e estabilização (0.8s `cubic-bezier(0.34, 1.56, 0.64, 1)`, cor Verde `#10B981`).
6. `error`: Oscilação angular e advertência (0.5s `ease-in-out`, cor Vermelho `#EF4444`).

---

## CAPÍTULO 06 — DESIGN TOKENS COMPLETOS

### 6.1 Nível 1: Tokens Primitivos (Valores Fundamentais)

```json
{
  "primitive": {
    "color": {
      "cyan-neon": "#00D4FF",
      "cyan-deep": "#0284C7",
      "pink-neon": "#FF2D9B",
      "pink-deep": "#D91B7C",
      "gold-neon": "#FFC107",
      "gold-deep": "#D97706",
      "black-canvas": "#0D0D0D",
      "surface-card": "#14141A",
      "surface-elevated": "#1C1C24",
      "white-neon": "#F8F9FF",
      "slate-muted": "#9EADC8",
      "slate-subtle": "#A1A1B5",
      "emerald-success": "#22C55E",
      "amber-warning": "#FFC107",
      "red-danger": "#EF4444",
      "blue-info": "#3B82F6",
      "iris-ai": "#8B7DFF"
    },
    "font-family": {
      "sora": "'Sora', system-ui, -apple-system, sans-serif",
      "inter": "'Inter', system-ui, -apple-system, sans-serif",
      "mono": "'IBM Plex Mono', ui-monospace, monospace"
    },
    "border-radius": {
      "control": "12px",
      "card": "16px",
      "modal": "20px",
      "pill": "9999px"
    },
    "duration": {
      "instant": "100ms",
      "fast": "150ms",
      "normal": "250ms",
      "slow": "350ms",
      "deliberate": "600ms",
      "ambient": "2400ms"
    },
    "easing": {
      "premium": "cubic-bezier(0.22, 1, 0.36, 1)",
      "spring-soft": "cubic-bezier(0.34, 1.56, 0.64, 1)",
      "expo-out": "cubic-bezier(0.16, 1, 0.3, 1)",
      "smooth": "cubic-bezier(0.4, 0, 0.2, 1)"
    }
  }
}
```

### 6.2 Nível 2: Tokens Semânticos (Finalidade e Contexto)

```json
{
  "semantic": {
    "dark": {
      "color-background": "#0D0D0D",
      "color-surface": "#14141A",
      "color-surface-elevated": "#1C1C24",
      "color-surface-hover": "#252532",
      "color-text-primary": "#F8F9FF",
      "color-text-secondary": "#9EADC8",
      "color-text-muted": "#A1A1B5",
      "color-border-subtle": "rgba(0, 212, 255, 0.18)",
      "color-border-strong": "rgba(0, 212, 255, 0.45)",
      "color-brand-primary": "#00D4FF",
      "color-brand-secondary": "#FF2D9B",
      "color-brand-accent": "#FFC107",
      "color-focus-ring": "2px solid #00D4FF",
      "shadow-card": "0 6px 20px rgba(0, 0, 0, 0.25)",
      "shadow-elevated": "0 12px 30px rgba(0, 0, 0, 0.65)"
    },
    "light": {
      "color-background": "#F4F7FB",
      "color-surface": "#FFFFFF",
      "color-surface-elevated": "#EDF2F7",
      "color-surface-hover": "#E2E8F0",
      "color-text-primary": "#0F172A",
      "color-text-secondary": "#64748B",
      "color-text-muted": "#475569",
      "color-border-subtle": "rgba(11, 19, 43, 0.12)",
      "color-border-strong": "rgba(2, 132, 199, 0.5)",
      "color-brand-primary": "#0284C7",
      "color-brand-secondary": "#D91B7C",
      "color-brand-accent": "#D97706",
      "color-focus-ring": "2px solid #0284C7",
      "shadow-card": "0 6px 20px rgba(0, 0, 0, 0.06)",
      "shadow-elevated": "0 12px 30px rgba(15, 23, 42, 0.08)"
    }
  }
}
```

### 6.3 Tokens em CSS Custom Properties Prontos para Produção

```css
:root,
html.dark,
[data-theme="dark"] {
  /* Tipografia */
  --font-display: 'Sora', system-ui, -apple-system, sans-serif;
  --font-interface: 'Inter', system-ui, -apple-system, sans-serif;
  --font-mono: 'IBM Plex Mono', ui-monospace, monospace;
  --font-features-rounded: "cv05", "cv11", "ss01";
  --tracking-display: -0.02em;
  --tracking-rounded: -0.012em;

  /* Raio de Borda Canônico */
  --radius-control: 12px;
  --radius-card: 16px;
  --radius-modal: 20px;
  --radius-pill: 9999px;

  /* Cores Primitivas e Semânticas Dark */
  --color-background: #0D0D0D;
  --color-surface: #14141A;
  --color-surface-elevated: #1C1C24;
  --color-surface-hover: #252532;
  --color-text-primary: #F8F9FF;
  --color-text-secondary: #9EADC8;
  --color-text-muted: #A1A1B5;

  --color-brand-primary: #00D4FF;
  --color-brand-secondary: #FF2D9B;
  --color-brand-accent: #FFC107;

  --color-border: rgba(0, 212, 255, 0.22);
  --color-border-subtle: rgba(0, 212, 255, 0.18);
  --color-border-strong: rgba(0, 212, 255, 0.45);
  --color-focus: #00D4FF;

  --color-success: #22C55E;
  --color-warning: #FFC107;
  --color-danger: #EF4444;
  --color-info: #3B82F6;
  --color-heading-iris: #8B7DFF;

  /* Headings Assinatura Dark */
  --color-heading-cyan: #00D4FF;
  --color-heading-gold: #FFC107;
  --color-heading-pink: #FF2D9B;
  --color-heading-blue: #3B82F6;

  /* Sombras e Halos */
  --shadow-card: 0 6px 20px rgba(0, 0, 0, 0.25);
  --shadow-elevated: 0 12px 30px rgba(0, 0, 0, 0.65);
  --glow-cyan: 0 0 24px rgba(0, 212, 255, 0.45);
  --glow-pink: 0 0 24px rgba(255, 45, 155, 0.45);
  --glow-gold: 0 0 24px rgba(255, 193, 7, 0.45);

  /* Easing e Duração */
  --ease-premium: cubic-bezier(0.22, 1, 0.36, 1);
  --ease-spring: cubic-bezier(0.34, 1.56, 0.64, 1);
  --ease-expo: cubic-bezier(0.16, 1, 0.3, 1);
  --duration-instant: 100ms;
  --duration-fast: 150ms;
  --duration-normal: 250ms;
  --duration-slow: 350ms;
}

html.light,
[data-theme="light"] {
  --color-background: #F4F7FB;
  --color-surface: #FFFFFF;
  --color-surface-elevated: #EDF2F7;
  --color-surface-hover: #E2E8F0;
  --color-text-primary: #0F172A;
  --color-text-secondary: #64748B;
  --color-text-muted: #475569;

  --color-brand-primary: #0284C7;
  --color-brand-secondary: #D91B7C;
  --color-brand-accent: #D97706;

  --color-border: rgba(2, 132, 199, 0.25);
  --color-border-subtle: rgba(11, 19, 43, 0.12);
  --color-border-strong: rgba(2, 132, 199, 0.5);
  --color-focus: #0284C7;

  --color-warning: #D97706;
  --color-heading-cyan: color-mix(in srgb, #0284C7 85%, #0D0D0D);
  --color-heading-gold: color-mix(in srgb, #D97706 70%, #0D0D0D);
  --color-heading-pink: #D91B7C;

  --shadow-card: 0 6px 20px rgba(0, 0, 0, 0.06);
  --shadow-elevated: 0 12px 30px rgba(15, 23, 42, 0.08);
}
```

---

## CAPÍTULO 07 — BIBLIOTECA E ESPECIFICAÇÃO DE COMPONENTES (58 PADRÕES)

O Catálogo Oficial de Componentes estabelece 58 componentes de alta tecnologia divididos em 8 categorias mestres:

### 7.1 Botões e Ações (`src/components/ui/button.tsx`)

#### 1. Button Primário CTA Neon (Pílula de Conversão)
- **Estrutura:** Elemento `<button>` com formato de pílula (`border-radius: 9999px`), padding vertical `12px`, padding horizontal `24px`.
- **Fundo:** Gradiente CTA Oficial: `linear-gradient(135deg, #FF2D9B 0%, #00D4FF 100%)`.
- **Tipografia:** Sora 700 (Bold), `14px`, cor `#F8F9FF`, letter-spacing `-0.01em`.
- **Halo & Sombra:** `box-shadow: 0 0 20px rgba(0, 212, 255, 0.35), 0 4px 12px rgba(0, 0, 0, 0.5)`.
- **Estados:**
  - *Default:* Escala 1.0, opacidade 1.0.
  - *Hover:* `filter: brightness(1.1)`, deslocamento `translateY(-2px)`, ampliação do halo para `0 0 28px rgba(0, 212, 255, 0.55)`, transição `250ms cubic-bezier(0.22, 1, 0.36, 1)`.
  - *Active:* `translateY(0)`, escala `0.98`, halo `0 0 12px rgba(0, 212, 255, 0.3)`.
  - *Focus-visible:* `outline: 2px solid #00D4FF`, `outline-offset: 3px`.
  - *Disabled:* `opacity: 0.45`, `filter: grayscale(0.8)`, `cursor: not-allowed`, sem hover.

#### 2. Button Vancouver Outline (Ação Secundária Tecnológica)
- **Estrutura:** `border-radius: 12px` (`radius-control`), fundo transparente ou translúcido `rgba(20, 20, 26, 0.6)` com `backdrop-filter: blur(12px)`.
- **Borda:** `1.5px solid rgba(0, 212, 255, 0.4)`.
- **Texto:** `#00D4FF`, Sora 600, `14px`.
- **Hover:** Fundo `rgba(0, 212, 255, 0.1)`, borda `#00D4FF`, `box-shadow: 0 0 16px rgba(0, 212, 255, 0.25)`.

### 7.2 Formulários e Controles

#### 1. CyberInput (Input com Anel Neon Acessível)
- **Dimensões:** Altura de `44px` (touch target WCAG), padding horizontal `16px`.
- **Raio de Borda:** `12px` (`radius-control`).
- **Fundo:** `#14141A` (Dark) / `#FFFFFF` (Light).
- **Borda Default:** `1px solid rgba(0, 212, 255, 0.22)` (Dark) / `1px solid rgba(11, 19, 43, 0.15)` (Light).
- **Tipografia:** Inter 400 com OpenType `cv05, cv11, ss01`, `14px`, cor `#F8F9FF` (Dark) / `#0F172A` (Light).
- **Estado de Foco:**
  - `outline: 2px solid #00D4FF;`
  - `outline-offset: 0;`
  - `border-color: #00D4FF;`
  - `box-shadow: 0 0 0 3px rgba(0, 212, 255, 0.2);`

#### 2. Switch Alternador Redondo
- **Dimensões:** Trilho `48px x 24px`, pino `20px x 20px`.
- **Raio:** `9999px` (Pill).
- **Trilho Inativo:** `#252530`, borda `1px solid rgba(0, 212, 255, 0.2)`.
- **Trilho Ativo:** Gradiente `#00D4FF` para `#FF2D9B`, com halo `0 0 12px rgba(0, 212, 255, 0.4)`.
- **Transição:** Pino desloca `24px` em `200ms cubic-bezier(0.22, 1, 0.36, 1)`.

### 7.3 Cards, Bento Grids e Superfícies

#### 1. BentoMetric Card (KPI de Receita)
- **Estrutura:** Card com `border-radius: 16px` (`radius-card`), padding interno `20px` a `24px`.
- **Fundo:** `#14141A` com `backdrop-filter: blur(16px)` e transparência de 85%.
- **Borda Canônica:** `1px solid rgba(0, 212, 255, 0.18)`.
- **Top Kicker:** IBM Plex Mono 600, `11px`, UPPERCASE, tracking `+0.08em`, cor `--color-heading-gold` (`#FFC107`).
- **Valor Numérico Principal:** IBM Plex Mono 700 (Bold), `32px` a `36px`, cor `#F8F9FF`, tabular figures.
- **Variação Percentual (Badge):** Pílula com `border-radius: 9999px`, padding `2px 8px`, tipografia IBM Plex Mono 600, `12px`. Verde `#22C55E` com fundo `rgba(34, 197, 94, 0.15)` para variação positiva.
- **Hover:** Elevação `translateY(-4px)`, sombra `0 12px 30px rgba(0, 0, 0, 0.65)`, brilho de borda `rgba(0, 212, 255, 0.45)`.

#### 2. Glassmorphism Card com Border Glow
```css
.bh-card-glass {
  background: rgba(20, 20, 26, 0.75);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border: 1px solid rgba(0, 212, 255, 0.22);
  border-radius: 16px;
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.35);
  transition: transform 250ms var(--ease-premium), border-color 250ms ease, box-shadow 250ms ease;
}

.bh-card-glass:hover {
  transform: translateY(-4px);
  border-color: rgba(0, 212, 255, 0.45);
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.6), 0 0 24px rgba(0, 212, 255, 0.15);
}
```

### 7.4 Navegação: Sidebar & Módulos Funcionais
A barra lateral de navegação organiza os pilares operacionais utilizando a **Paleta Funcional de Acentos**:
- **Hub Comercial / CRM:** Acento Dourado `#FFC107`
- **Inteligência de Mercado / Dados:** Acento Ciano `#00D4FF`
- **Cadência de Vendas:** Acento Verde Esmeralda `#10B981`
- **Performance Comercial:** Acento Rosa Neon `#FF2D9B`
- **Forecast & Previsibilidade:** Acento Púrpura `#A855F7`
- **Copiloto & Inteligência Artificial:** Acento Índigo `#6366F1`
- **Voz, Telefonia & Dialer:** Acento Coral Magenta `#FB7185`
- **Conectores & Automações:** Acento Turquesa `#14B8A6`

### 7.5 Feedback e Modais
- **Dialog Modal:** Raio de `20px` (`radius-modal`), fundo `#14141A` (com 96% de opacidade), borda `1.5px solid rgba(0, 212, 255, 0.3)`, backdrop escurecido com `rgba(0, 0, 0, 0.75)` e `backdrop-filter: blur(8px)`. Foco contido acessível (Trap focus).
- **Command Palette (`Ctrl+K`):** Caixa de busca central flutuante com raio de `16px`, barra de input em Sora 16px, lista de atalhos e botões de comando em IBM Plex Mono.

---

## CAPÍTULO 08 — GRID, ESPAÇAMENTOS E COMPOSIÇÃO

### 8.1 Sistema de Espaçamento Base 4px / 8px

| Token | Valor em Pixels | Rem | Aplicação Principal |
| :--- | :--- | :--- | :--- |
| `--space-1` | `4px` | `0.25rem` | Gaps mínimos entre ícones e badges, micro-paddings. |
| `--space-2` | `8px` | `0.5rem` | Gap entre tags, padding interno de botões compactos. |
| `--space-3` | `12px` | `0.75rem` | Padding vertical de inputs e botões padrão. |
| `--space-4` | `16px` | `1.0rem` | Padding horizontal de botões, gap padrão de formulários. |
| `--space-5` | `20px` | `1.25rem` | Padding interno de cards Bento e painéis de tabela. |
| `--space-6` | `24px` | `1.5rem` | Padding de modais, gap entre colunas de grid principal. |
| `--space-8` | `32px` | `2.0rem` | Separação entre seções operacionais e headers de página. |
| `--space-12`| `48px` | `3.0rem` | Margens de seções de apresentação e heros. |
| `--space-16`| `64px` | `4.0rem` | Espaçamento de blocos de alto impacto em landing pages. |

### 8.2 Grid de Layout e Containers
- **Container Máximo (Content Max Width):** `1440px` (Dashboard e Telas SaaS) e `1280px` (Landing Pages).
- **Grid de Dashboard (Bento Layout):** 12 colunas flexíveis com `gap: 20px` (desktop) e `gap: 12px` (mobile).
- **Sidebar Fixa / Retrátil:** Largura expandida de `260px`, largura compactada de `72px`.

---

## CAPÍTULO 09 — RESPONSIVIDADE E ADAPTAÇÃO DE INTERFACES

### 9.1 Breakpoints Oficiais

| Ponto de Quebra | Largura Mínima | Dispositivo Alvo | Adaptação Visual |
| :--- | :--- | :--- | :--- |
| **`xs`** | `< 480px` | Smartphones pequenos | Coluna única, modais viram bottom-sheets, botões ocupam 100% de largura, avatares reduzem para 36px. |
| **`sm`** | `640px` | Smartphones e Phablets | Sidebar vira drawer off-canvas (Menu hambúrguer). |
| **`md`** | `768px` | Tablets portrait | Grid de 2 colunas para cards Bento, tabelas com scroll horizontal ou visualização em cartões empilhados. |
| **`lg`** | `1024px` | Tablets landscape e Laptops | Sidebar compacta (ícones 72px) ou fixa (260px), grid de 3 colunas. |
| **`xl`** | `1280px` | Monitores Desktop padrão | Grid completo de 4 colunas para métricas, exibição integral de dashboards. |
| **`2xl`** | `1536px` | Monitores Widescreen / Ultra-wide | Limitação de container centralizado a 1440px com respiros laterais simétricos. |

---

## CAPÍTULO 10 — MOTION DESIGN E ANIMAÇÕES

O sistema de movimento do Birth Hub 360° é regido por curvas de física realística configuradas em Framer Motion (`src/lib/motion.ts`):

```mermaid
graph LR
    subgraph Curvas["Curvas de Aceleração (Easing)"]
        PREMIUM["EASE_PREMIUM<br/>[0.22, 1, 0.36, 1]<br/>Transições de página e modais"]
        SPRING["EASE_SPRING_SOFT<br/>[0.34, 1.56, 0.64, 1]<br/>Popups, badges e confirmações"]
        EXPO["EASE_OUT_EXPO<br/>[0.16, 1, 0.3, 1]<br/>Fades e revelação instantânea"]
        SMOOTH["EASE_IN_OUT_SMOOTH<br/>[0.4, 0, 0.2, 1]<br/>Loops contínuos e pulso cósmico"]
    end
```

### 10.1 Tabela de Duração e Molas Físicas

| Nome do Token | Duração / Parâmetro | Aplicação |
| :--- | :--- | :--- |
| `instant` | `100ms` | Toggles, checkboxes, estados de clique imediato. |
| `fast` | `150ms` | Tooltips, hovers de botão, ativação de menu dropdown. |
| `base` / `normal` | `250ms` | Expansão de accordion, rotação de chevron, transição de card. |
| `deliberate` / `slow`| `350ms` | Entrada de gavetas laterais (Drawers), abertura de modais. |
| `gentle` | `600ms` | Transição de gráficos de barras e animação de linha temporal. |
| `SPRING_SNAPPY` | `stiffness: 420, damping: 32, mass: 0.7` | Botão magnético e feedback tátil de clique. |
| `SPRING_SOFT` | `stiffness: 260, damping: 24, mass: 0.9` | Escalonamento de cards Bento e revelação suave de modal. |

### 10.2 Animações Chave e Variantes Oficiais

#### 1. Transição de Página Suave (`pageTransition`)
```typescript
export const pageTransition: Variants = {
  initial: { opacity: 0, y: 18, scale: 0.99, filter: 'blur(8px)' },
  animate: {
    opacity: 1,
    y: 0,
    scale: 1,
    filter: 'blur(0px)',
    transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
  },
  exit: {
    opacity: 0,
    y: -12,
    scale: 0.99,
    filter: 'blur(6px)',
    transition: { duration: 0.25, ease: [0.22, 1, 0.36, 1] },
  },
};
```

#### 2. Shimmer Beam (Varredura Luminosa em Cards & Badges)
```typescript
export const shimmerBeam: Variants = {
  initial: { x: '-100%', opacity: 0 },
  hover: {
    x: '200%',
    opacity: [0, 0.7, 0],
    transition: { duration: 0.85, ease: [0.16, 1, 0.3, 1] },
  },
};
```

---

## CAPÍTULO 11 — MICROINTERAÇÕES E ESTADOS VISUAIS

### 11.1 Spatial UI: Inclinação 3D (`useTilt`)
- **Comportamento:** Elementos de destaque (cards de planos, avatares dos personagens e cards de heros) inclinam suavemente em direção à posição do cursor do usuário com intensidade calibrada entre `8°` e `10°`.
- **Fórmula de Movimento:**
  - $R_x = (y_{rel} - 0.5) \times -\text{intensidade}$
  - $R_y = (x_{rel} - 0.5) \times \text{intensidade}$
  - Perspectiva 3D: `transformPerspective: 800px`.
- **Restrição Crucial de Engenharia:** Em dispositivos móveis / touch (`pointer: coarse`) e sob `prefers-reduced-motion`, a inclinação 3D é desativada por completo para garantir 60/120 FPS cravados e zero consumo indevido de bateria.

### 11.2 Botão Magnético (`useMagnetic`)
- **Comportamento:** No hover, botões de ação e ícones de navegação são puxados sutilmente em direção ao mouse em uma fração de `35%` da distância do centro, simulando campo gravitacional magnético. Ao retirar o cursor, o elemento retorna à posição original com mola física `SPRING_SNAPPY`.

### 11.3 Matriz de Estados dos Componentes
Todo componente interativo do ecossistema deve possuir manifestação visual explícita para os 10 estados canônicos:
1. `default`: Aparência base conforme tokens.
2. `hover`: Aumento de luminosidade `filter: brightness(1.1)` e halo sutil.
3. `focus-visible`: Anel de 2px de espessura com offset de 2px a 3px em Azul Neon `#00D4FF`.
4. `active`: Compressão de escala para `0.98` e ancoragem física.
5. `selected`: Borda de realce ativa com preenchimento translúcido de 12% da cor primária.
6. `disabled`: Opacidade de 45%, remoção de ponteiro de evento (`pointer-events: none`).
7. `loading`: Desativação de clique, exibição de spinner orbital ou barra shimmer.
8. `success`: Borda e ícone em Verde `#22C55E`.
9. `warning`: Borda e ícone em Dourado `#FFC107`.
10. `error`: Borda e ícone em Vermelho `#EF4444` com mensagem de erro em Inter 13px.

---

## CAPÍTULO 12 — TEMAS CLARO E ESCURO

### 12.1 Matriz Comparativa de Superfícies e Contraste

| Elemento Visual | Dark Mode (Canvas Principal) | Light Mode (Adaptação Acessível) | Regra de Conversão |
| :--- | :--- | :--- | :--- |
| **Canvas Global** | `#0D0D0D` (Preto Neon) | `#F4F7FB` (Azul Névoa Claro) | Inversão polar de contraste. |
| **Superfície Card** | `#14141A` (Cinza Espacial) | `#FFFFFF` (Branco Puro) | Mantém raio de 16px e padding idêntico. |
| **Bordas de Card** | `rgba(0, 212, 255, 0.18)` | `rgba(11, 19, 43, 0.12)` | Substitui ciano luminoso por tonalidade marinho sutil. |
| **Texto Primário** | `#F8F9FF` (Branco Neon) | `#0F172A` (Slate Escuro 900) | Contraste > 14:1 em ambos os temas. |
| **Texto Secundário** | `#9EADC8` (Slate Azulado) | `#64748B` (Slate Médio 500) | Contraste > 4.5:1 (WCAG AA). |
| **Acentos Neon** | `#00D4FF` / `#FF2D9B` / `#FFC107` | `#0284C7` / `#D91B7C` / `#D97706` | Cores recalibradas para profundidade visual sobre branco. |
| **Sombras** | `0 12px 30px rgba(0, 0, 0, 0.65)` | `0 12px 30px rgba(15, 23, 42, 0.08)` | Troca sombra de oclusão preta por sombra difusa azulada. |

---

## CAPÍTULO 13 — ACESSIBILIDADE E USABILIDADE (WCAG 2.2 AA)

### 13.1 Critérios Mínimos Obrigatórios e Não-Negociáveis
1. **Contraste Mínimo de Texto (Critério 1.4.3):**
   - Texto normal (< 18px ou < 14px bold): relação mínima de **4.5:1** contra o fundo imediato.
   - Texto grande (≥ 18px ou ≥ 14px bold): relação mínima de **3.0:1**.
   - É estritamente proibido aplicar texto em Dourado Neon claro (`#FFC107`) diretamente sobre fundos brancos sem adaptação para `#D97706` ou inclusão de fundo escurecido.
2. **Anel de Foco Visível (Critério 2.4.7):**
   - Todo elemento focável por teclado (`TAB`) deve exibir contorno inequívoco: `outline: 2px solid var(--color-focus); outline-offset: 2px;`.
   - Proibido remover outline com `outline: none` sem fornecer substituto equivalente.
3. **Alvos de Toque Mínimos (Critério 2.5.8):**
   - Tamanho mínimo de toque em mobile: **44px x 44px** (ou espaçamento compensatório em controles menores).
4. **Respeito a `prefers-reduced-motion` (Critério 2.3.3):**
   - Usuários com redução de movimento ativada no sistema operacional não recebem animações de rolagem, parallax ou giros 3D contínuos. As transições colapsam para `fade` suave de 150ms ou tornam-se estáticas.

---

## CAPÍTULO 14 — REGRAS DE APLICAÇÃO E RESTRIÇÕES DA MARCA

### 14.1 O que NUNCA Fazer com a Identidade
- ❌ **NUNCA** alterar as proporções do logotipo (esticar ou comprimir eixos X/Y).
- ❌ **NUNCA** substituir a tríade tipográfica (Sora, Inter, IBM Plex Mono) por fontes de sistema genéricas como Arial ou Calibri.
- ❌ **NUNCA** redesenhar o monograma "B" do núcleo do logotipo ou removê-lo nas aplicações oficiais.
- ❌ **NUNCA** utilizar ilustrações humanas figurativas, bancos de imagens genéricos ou avatares de desenhos animados para representar agentes de IA. Use exclusivamente os 9 personagens vetoriais oficiais.
- ❌ **NUNCA** misturar números em fontes normais nos dashboards de métricas; todos os números e valores em reais (`R$`) devem usar **IBM Plex Mono** com alinhamento tabular à direita.
- ❌ **NUNCA** inventar novas cores primárias de marca além do Azul Neon (`#00D4FF`), Rosa Neon (`#FF2D9B`) e Dourado Neon (`#FFC107`).

---

## CAPÍTULO 15 — ESPECIFICAÇÕES TÉCNICAS DE IMPLEMENTAÇÃO

### 15.1 Arquitetura Front-end Recomendada
- **Ambiente Web:** React 18/19 ou Next.js com Tailwind CSS v4 e Framer Motion.
- **Ambiente Mobile:** Capacitor com WebView acelerada por hardware e armazenamento SQLite offline-first.
- **Fontes Self-Hosted:** As fontes devem ser empacotadas localmente no diretório `/fonts/` (`woff2` para Sora e Inter, `ttf` para IBM Plex Mono) com fallback `system-ui, -apple-system, sans-serif` para garantir carregamento instantâneo offline sem dependência de CDNs externas.

---

## CAPÍTULO 16 — EXEMPLOS DE APLICAÇÃO VISUAL

### 16.1 Cartão Bento de KPI em React + Tailwind CSS
```tsx
import React from 'react';
import { ArrowUpRight } from 'lucide-react';

interface MetricProps {
  label: string;
  value: string;
  percentage: string;
  kicker: string;
}

export const BentoMetricCard: React.FC<MetricProps> = ({ label, value, percentage, kicker }) => {
  return (
    <div className="relative overflow-hidden rounded-[16px] border border-[rgba(0,212,255,0.18)] bg-[#14141A] p-6 shadow-[0_6px_20px_rgba(0,0,0,0.25)] transition-all duration-250 hover:-translate-y-1 hover:border-[rgba(0,212,255,0.45)] hover:shadow-[0_12px_30px_rgba(0,0,0,0.65)]">
      {/* Kicker Superior */}
      <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[#FFC107]">
        {kicker}
      </span>
      
      {/* Título do Indicador */}
      <h3 className="mt-1 font-display text-[15px] font-semibold text-[#F8F9FF]">
        {label}
      </h3>
      
      {/* Valor Heroico Tabular */}
      <div className="mt-4 flex items-baseline justify-between">
        <span className="font-mono text-[32px] font-bold text-[#F8F9FF]">
          {value}
        </span>
        
        {/* Badge de Variação Positiva */}
        <span className="inline-flex items-center gap-1 rounded-full bg-[rgba(34,197,94,0.15)] px-2.5 py-0.5 font-mono text-[12px] font-semibold text-[#22C55E]">
          <ArrowUpRight className="h-3.5 w-3.5" />
          {percentage}
        </span>
      </div>
    </div>
  );
};
```

---

## CAPÍTULO 17 — CHECKLIST DE FIDELIDADE E AUDITORIA VISUAL

Antes de homologar qualquer nova tela ou componente, verifique:

- [ ] **Grafia do Nome:** O nome `Birth Hub 360°` está grafado com espaçamento e grau corretos?
- [ ] **Logotipo:** Foi utilizado o vetor oficial com 6 arcos, núcleo preto e monograma "B" em `#F8F9FF`?
- [ ] **Tríade Tipográfica:** Os títulos usam Sora? O corpo e tabelas usam Inter com `cv05, cv11, ss01`? Os dados e KPIs usam IBM Plex Mono?
- [ ] **Cores Canônicas:** Os acentos derivam de `#00D4FF`, `#FF2D9B` e `#FFC107`?
- [ ] **Superfícies Dark:** O fundo canvas é `#0D0D0D` e os cards são `#14141A`?
- [ ] **Bordas e Raio:** Cards usam `16px`, controles usam `12px`, modais usam `20px` e tags usam `9999px`?
- [ ] **WCAG 2.2 AA:** O contraste de textos supera 4.5:1 e todo controle possui foco visível de 2px?
- [ ] **Motion Acessível:** Todas as animações respeitam `prefers-reduced-motion` e desativam Spatial Tilt em touch?
- [ ] **Personagens dos Pilares:** Foram utilizados os avatares sintéticos vetoriais exclusivos, sem imagens genéricas?

---

## CAPÍTULO 18 — INVENTÁRIO DE RECURSOS NECESSÁRIOS

| Categoria | Caminho Canônico no Repositório | Descrição / Formato |
| :--- | :--- | :--- |
| **Logotipo Horizontal** | `identidade-visual/birthhub360/logos/birthhub360-logo-horizontal.svg` | Vetor SVG 946x256, oficial para headers e documentos. |
| **Emblema Orbital (Ícone)**| `identidade-visual/birthhub360/logos/birthhub360-simbolo.svg` | Vetor SVG 256x256, símbolo autônomo com anel orbital e "B". |
| **Favicon** | `public/favicon.svg` e `public/favicon.ico` | Ícone vetorial e ICO para abas e atalhos de navegador. |
| **Personagens (9 Bots)** | `identidade-visual/birthhub360/characters/*.svg` | 9 SVGs autocontidos (`orbit`, `nexus`, `aria`, `vanguard`, `oracle`, `core`, `spark`, `echo`, `sudo`). |
| **Fontes Locais** | `public/fonts/sora-*.woff2`, `inter-*.woff2`, `ibm-plex-mono-*.ttf` | Arquivos de fontes tipográficas para uso offline. |
| **Tokens CSS** | `identidade-visual/birthhub360/tokens/birthhub360.css` | Definição integral das variáveis `:root` e `.light`. |
| **Tokens JSON** | `identidade-visual/birthhub360/tokens/birthhub360.json` | Tokens de design agnósticos para integração em qualquer pipeline. |
| **Biblioteca de Motion** | `src/lib/motion.ts` | Variantes Framer Motion, hooks `useTilt`, `useMagnetic` e curvas de easing. |

---

## APÊNDICE: PROMPT UNIVERSAL DE IMPLEMENTAÇÃO DA IDENTIDADE VISUAL

*(Copie e forneça este prompt a qualquer outro agente ou equipe de engenharia para aplicar a identidade visual em um novo produto)*

```markdown
Você é um Engenheiro Front-end Sênior e Especialista em Design Systems encarregado de implementar a identidade visual do **Birth Hub 360°**.

Sua meta é aplicar 100% da identidade visual documentada com máxima fidelidade, respeitando as seguintes regras inegociáveis:

1. **PRESERVAÇÃO INTEGRAL DA IDENTIDADE:** Não reinvente cores, não redesenhe logotipos e não substitua fontes.
2. **TRÍADE TIPOGRÁFICA:**
   - Sora para títulos (Hero, H1-H6) e botões de ação primária.
   - Inter para textos, parágrafos, menus e tabelas (com font-feature-settings: "cv05", "cv11", "ss01" ativado).
   - IBM Plex Mono para métricas, KPIs, moeda (R$), percentuais, badges e telemetria.
3. **SISTEMA CROMÁTICO:**
   - Dark Mode (Canvas): Fundo #0D0D0D, Superfície Card #14141A, Borda rgba(0, 212, 255, 0.18).
   - Tríade Neon: Azul Neon #00D4FF, Rosa Neon #FF2D9B, Dourado Neon #FFC107.
   - No Light Mode: Fundo #F4F7FB, Card #FFFFFF, Texto #0F172A, Azul #0284C7, Rosa #D91B7C, Dourado #D97706.
4. **RAIOS DE BORDA:** 12px para controles e inputs, 16px para cards, 20px para modais e 9999px para pílulas.
5. **MOTION DESIGN:** Use curvas de física realística: EASE_PREMIUM [0.22, 1, 0.36, 1] e tempos de 150ms a 350ms. Respeite estritamente prefers-reduced-motion e desative efeitos de cursor/tilt em telas de toque.
6. **ACERVO INSTITUCIONAL:** Utilize exclusivamente os logotipos vetoriais SVG oficiais e os 9 personagens sintéticos vetoriais (Orbit, Nexus, Aria, Vanguard, Oracle, Core, Spark, Echo, Sudo). Não use fotografias ou avatares ilustrados antropomórficos.
7. **ACESSIBILIDADE:** Garanta conformidade WCAG 2.2 AA (contraste mínimo 4.5:1 e foco visível outline 2px em todos os controles).
```

---
*Manual Mestre concluído, auditado e consolidado para reprodução universal e independente.*
