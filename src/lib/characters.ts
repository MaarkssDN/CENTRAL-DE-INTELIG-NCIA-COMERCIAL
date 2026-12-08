export type CharacterId =
  | 'orbit'
  | 'nexus'
  | 'aria'
  | 'vanguard'
  | 'oracle'
  | 'core'
  | 'spark'
  | 'echo'
  | 'sudo';

export type CharacterState =
  | 'idle'
  | 'listening'
  | 'processing'
  | 'speaking'
  | 'success'
  | 'error';

export interface CharacterPalette {
  primary: string;
  primaryRgb: string;
  secondary: string;
  secondaryRgb: string;
  accent: string;
  gradientDark: string;
  gradientLight: string;
  halo: string;
  heading: string;
  subheading: string;
}

export interface CharacterExpressionConfig {
  animation: string;
  scale: number;
  haloOpacity: number;
  statusColor: string;
  description: string;
}

export interface CharacterDefinition {
  id: CharacterId;
  name: string;
  pillar: string;
  module: string;
  role: string;
  ariaLabel: string;
  command: string;
  archetype: string;
  palette: CharacterPalette;
  assets: {
    svg: string;
    viewBox: string;
  };
  expressions: Record<CharacterState, CharacterExpressionConfig>;
}

export const BIRTHHUB_CHARACTERS: Record<CharacterId, CharacterDefinition> = {
  orbit: {
    id: 'orbit',
    name: 'Orbit',
    pillar: 'PILAR 01 — HUB COMERCIAL',
    module: 'crm',
    role: 'Guardião do CRM',
    ariaLabel: 'Orbit, módulo de gestão de pipeline CRM e negócios ativos',
    command: 'Ei Orbit',
    archetype: 'Quadro Kanban de Pipeline CRM',
    palette: {
      primary: '#2A9D8F',
      primaryRgb: '42, 157, 143',
      secondary: '#E9C46A',
      secondaryRgb: '233, 196, 106',
      accent: '#E76F51',
      gradientDark: 'linear-gradient(135deg, rgba(42, 157, 143, 0.24) 0%, rgba(233, 196, 106, 0.14) 100%)',
      gradientLight: 'linear-gradient(135deg, rgba(42, 157, 143, 0.14) 0%, rgba(233, 196, 106, 0.10) 100%)',
      halo: '0 0 28px rgba(42, 157, 143, 0.28)',
      heading: '#E9C46A',
      subheading: '#2A9D8F',
    },
    assets: {
      svg: '/brand/characters/orbit.svg',
      viewBox: '0 0 128 128',
    },
    expressions: {
      idle: {
        animation: 'orbit-idle 6s ease-in-out infinite',
        scale: 1,
        haloOpacity: 0.28,
        statusColor: '#2A9D8F',
        description: 'Monitoramento contínuo das etapas do pipeline',
      },
      listening: {
        animation: 'orbit-listening 1.8s ease-in-out infinite',
        scale: 1.04,
        haloOpacity: 0.55,
        statusColor: '#E9C46A',
        description: 'Acompanhando atualização de negócio',
      },
      processing: {
        animation: 'orbit-spin-fast 1.2s cubic-bezier(0.4, 0, 0.2, 1) infinite',
        scale: 1.02,
        haloOpacity: 0.65,
        statusColor: '#F4A261',
        description: 'Sincronizando cartões entre estágios do funil',
      },
      speaking: {
        animation: 'orbit-speaking 2s ease-in-out infinite',
        scale: 1.03,
        haloOpacity: 0.50,
        statusColor: '#E9C46A',
        description: 'Apresentando resumo de oportunidades ativas',
      },
      success: {
        animation: 'orbit-success 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) forwards',
        scale: 1.06,
        haloOpacity: 0.72,
        statusColor: '#2A9D8F',
        description: 'Negócio avançado e validado com sucesso',
      },
      error: {
        animation: 'orbit-error 0.5s ease-in-out',
        scale: 0.98,
        haloOpacity: 0.65,
        statusColor: '#E76F51',
        description: 'Alerta de negócio travado ou pendência no funil',
      },
    },
  },
  nexus: {
    id: 'nexus',
    name: 'Nexus',
    pillar: 'PILAR 02 — INTELIGÊNCIA DE MERCADO',
    module: 'market-intelligence',
    role: 'Analista de Dados',
    ariaLabel: 'Nexus, módulo de prospecção, dossiê corporativo e inteligência de mercado',
    command: 'Ei Nexus',
    archetype: 'Lupa de Prospecção & Dossiê de Mercado',
    palette: {
      primary: '#E9C46A',
      primaryRgb: '233, 196, 106',
      secondary: '#2A9D8F',
      secondaryRgb: '42, 157, 143',
      accent: '#E76F51',
      gradientDark: 'linear-gradient(135deg, rgba(233, 196, 106, 0.22) 0%, rgba(42, 157, 143, 0.14) 100%)',
      gradientLight: 'linear-gradient(135deg, rgba(42, 157, 143, 0.14) 0%, rgba(233, 196, 106, 0.12) 100%)',
      halo: '0 0 28px rgba(233, 196, 106, 0.28)',
      heading: '#E9C46A',
      subheading: '#F4A261',
    },
    assets: {
      svg: '/brand/characters/nexus.svg',
      viewBox: '0 0 128 128',
    },
    expressions: {
      idle: {
        animation: 'nexus-idle 5s ease-in-out infinite',
        scale: 1,
        haloOpacity: 0.28,
        statusColor: '#2A9D8F',
        description: 'Mapeamento constante de contas e sinais de mercado',
      },
      listening: {
        animation: 'nexus-listening 1.6s ease-in-out infinite',
        scale: 1.04,
        haloOpacity: 0.58,
        statusColor: '#E9C46A',
        description: 'Capturando critérios de busca e filtros de ICP',
      },
      processing: {
        animation: 'nexus-crystallize 1s ease-in-out infinite alternate',
        scale: 1.03,
        haloOpacity: 0.68,
        statusColor: '#F4A261',
        description: 'Enriquecendo dados cadastrais e decisores',
      },
      speaking: {
        animation: 'nexus-speaking 2s ease-in-out infinite',
        scale: 1.03,
        haloOpacity: 0.52,
        statusColor: '#2A9D8F',
        description: 'Exibindo dossiê consolidado da conta',
      },
      success: {
        animation: 'nexus-success 0.7s cubic-bezier(0.34, 1.56, 0.64, 1) forwards',
        scale: 1.06,
        haloOpacity: 0.75,
        statusColor: '#2A9D8F',
        description: 'Contas qualificadas e prontas para abordagem',
      },
      error: {
        animation: 'nexus-error 0.5s ease-in-out',
        scale: 0.98,
        haloOpacity: 0.65,
        statusColor: '#E76F51',
        description: 'Falha na consulta externa de enriquecimento',
      },
    },
  },
  aria: {
    id: 'aria',
    name: 'Aria',
    pillar: 'PILAR 03 — ORQUESTRAÇÃO DE VENDAS',
    module: 'daily-plan',
    role: 'Maestrina de Fluxos',
    ariaLabel: 'Aria, módulo de cadência comercial, agenda e orquestração de vendas',
    command: 'Ei Aria',
    archetype: 'Cadência Multicanal de Vendas',
    palette: {
      primary: '#2A9D8F',
      primaryRgb: '42, 157, 143',
      secondary: '#F4A261',
      secondaryRgb: '244, 162, 97',
      accent: '#E9C46A',
      gradientDark: 'linear-gradient(135deg, rgba(42, 157, 143, 0.24) 0%, rgba(244, 162, 97, 0.14) 100%)',
      gradientLight: 'linear-gradient(135deg, rgba(42, 157, 143, 0.14) 0%, rgba(244, 162, 97, 0.10) 100%)',
      halo: '0 0 28px rgba(42, 157, 143, 0.28)',
      heading: '#E9C46A',
      subheading: '#2A9D8F',
    },
    assets: {
      svg: '/brand/characters/aria.svg',
      viewBox: '0 0 128 128',
    },
    expressions: {
      idle: {
        animation: 'aria-idle 6s ease-in-out infinite',
        scale: 1,
        haloOpacity: 0.28,
        statusColor: '#2A9D8F',
        description: 'Cadência comercial organizada para o dia',
      },
      listening: {
        animation: 'aria-listening 1.8s ease-in-out infinite',
        scale: 1.04,
        haloOpacity: 0.55,
        statusColor: '#E9C46A',
        description: 'Registrando próximo ponto de contato',
      },
      processing: {
        animation: 'aria-undulate-fast 1.2s ease-in-out infinite',
        scale: 1.03,
        haloOpacity: 0.65,
        statusColor: '#F4A261',
        description: 'Sequenciando e-mails, ligações e follow-ups',
      },
      speaking: {
        animation: 'aria-speaking 2s ease-in-out infinite',
        scale: 1.03,
        haloOpacity: 0.52,
        statusColor: '#2A9D8F',
        description: 'Orientando prioridades da agenda comercial',
      },
      success: {
        animation: 'aria-success 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) forwards',
        scale: 1.06,
        haloOpacity: 0.72,
        statusColor: '#2A9D8F',
        description: 'Etapas da cadência concluídas no prazo',
      },
      error: {
        animation: 'aria-error 0.5s ease-in-out',
        scale: 0.98,
        haloOpacity: 0.65,
        statusColor: '#E76F51',
        description: 'Compromisso pendente ou atraso na cadência',
      },
    },
  },
  vanguard: {
    id: 'vanguard',
    name: 'Vanguard',
    pillar: 'PILAR 04 — PERFORMANCE COMERCIAL',
    module: 'dashboard',
    role: 'Estrategista de Metas',
    ariaLabel: 'Vanguard, módulo de performance comercial, metas e painel executivo',
    command: 'Ei Vanguard',
    archetype: 'Gráfico de Performance & Marco de Meta',
    palette: {
      primary: '#E76F51',
      primaryRgb: '231, 111, 81',
      secondary: '#E9C46A',
      secondaryRgb: '233, 196, 106',
      accent: '#2A9D8F',
      gradientDark: 'linear-gradient(135deg, rgba(231, 111, 81, 0.24) 0%, rgba(233, 196, 106, 0.14) 100%)',
      gradientLight: 'linear-gradient(135deg, rgba(231, 111, 81, 0.14) 0%, rgba(233, 196, 106, 0.10) 100%)',
      halo: '0 0 28px rgba(231, 111, 81, 0.28)',
      heading: '#E9C46A',
      subheading: '#F4A261',
    },
    assets: {
      svg: '/brand/characters/vanguard.svg',
      viewBox: '0 0 128 128',
    },
    expressions: {
      idle: {
        animation: 'vanguard-idle 5s ease-in-out infinite',
        scale: 1,
        haloOpacity: 0.28,
        statusColor: '#E76F51',
        description: 'Acompanhamento executivo de metas e conversão',
      },
      listening: {
        animation: 'vanguard-listening 1.5s ease-in-out infinite',
        scale: 1.04,
        haloOpacity: 0.55,
        statusColor: '#E9C46A',
        description: 'Avaliando ritmo atual frente ao objetivo mensal',
      },
      processing: {
        animation: 'vanguard-thrust 0.9s ease-in-out infinite alternate',
        scale: 1.03,
        haloOpacity: 0.68,
        statusColor: '#F4A261',
        description: 'Consolidando indicadores de receita e volume',
      },
      speaking: {
        animation: 'vanguard-speaking 1.8s ease-in-out infinite',
        scale: 1.03,
        haloOpacity: 0.52,
        statusColor: '#E76F51',
        description: 'Destacando alavancas de fechamento',
      },
      success: {
        animation: 'vanguard-success 0.7s cubic-bezier(0.34, 1.56, 0.64, 1) forwards',
        scale: 1.07,
        haloOpacity: 0.75,
        statusColor: '#2A9D8F',
        description: 'Meta comercial atingida com folga',
      },
      error: {
        animation: 'vanguard-error 0.5s ease-in-out',
        scale: 0.98,
        haloOpacity: 0.65,
        statusColor: '#E76F51',
        description: 'Desvio detectado na projeção de meta',
      },
    },
  },
  oracle: {
    id: 'oracle',
    name: 'Oracle',
    pillar: 'PILAR 05 — PREVISIBILIDADE COMERCIAL',
    module: 'forecast',
    role: 'Visionário de Forecast',
    ariaLabel: 'Oracle, módulo de previsibilidade, analytics e forecast comercial',
    command: 'Ei Oracle',
    archetype: 'Curva Preditiva de Forecast & Tendência',
    palette: {
      primary: '#F4A261',
      primaryRgb: '244, 162, 97',
      secondary: '#2A9D8F',
      secondaryRgb: '42, 157, 143',
      accent: '#E9C46A',
      gradientDark: 'linear-gradient(135deg, rgba(244, 162, 97, 0.24) 0%, rgba(42, 157, 143, 0.14) 100%)',
      gradientLight: 'linear-gradient(135deg, rgba(244, 162, 97, 0.14) 0%, rgba(42, 157, 143, 0.10) 100%)',
      halo: '0 0 28px rgba(244, 162, 97, 0.28)',
      heading: '#E9C46A',
      subheading: '#F4A261',
    },
    assets: {
      svg: '/brand/characters/oracle.svg',
      viewBox: '0 0 128 128',
    },
    expressions: {
      idle: {
        animation: 'oracle-idle 6s ease-in-out infinite',
        scale: 1,
        haloOpacity: 0.28,
        statusColor: '#F4A261',
        description: 'Leitura contínua da curva de previsibilidade',
      },
      listening: {
        animation: 'oracle-listening 1.8s ease-in-out infinite',
        scale: 1.04,
        haloOpacity: 0.58,
        statusColor: '#2A9D8F',
        description: 'Ajustando horizonte e cenários de receita',
      },
      processing: {
        animation: 'oracle-scanning 1.2s ease-in-out infinite',
        scale: 1.03,
        haloOpacity: 0.68,
        statusColor: '#E9C46A',
        description: 'Recalculando faixas de confiança do forecast',
      },
      speaking: {
        animation: 'oracle-speaking 2s ease-in-out infinite',
        scale: 1.03,
        haloOpacity: 0.52,
        statusColor: '#F4A261',
        description: 'Apresentando projeção de fechamento do período',
      },
      success: {
        animation: 'oracle-success 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) forwards',
        scale: 1.06,
        haloOpacity: 0.75,
        statusColor: '#2A9D8F',
        description: 'Projeção calibrada com alta precisão',
      },
      error: {
        animation: 'oracle-error 0.5s ease-in-out',
        scale: 0.98,
        haloOpacity: 0.65,
        statusColor: '#E76F51',
        description: 'Variação atípica na base histórica de forecast',
      },
    },
  },
  core: {
    id: 'core',
    name: 'Core',
    pillar: 'PILAR 06 — INTELIGÊNCIA ARTIFICIAL',
    module: 'intelligence',
    role: 'Mente Principal',
    ariaLabel: 'Core, módulo central do Hub de IA e síntese comercial',
    command: 'Ei Core',
    archetype: 'Processador Cognitivo de Inteligência Comercial',
    palette: {
      primary: '#E9C46A',
      primaryRgb: '233, 196, 106',
      secondary: '#264653',
      secondaryRgb: '38, 70, 83',
      accent: '#2A9D8F',
      gradientDark: 'linear-gradient(135deg, rgba(233, 196, 106, 0.24) 0%, rgba(42, 157, 143, 0.14) 100%)',
      gradientLight: 'linear-gradient(135deg, rgba(38, 70, 83, 0.14) 0%, rgba(233, 196, 106, 0.12) 100%)',
      halo: '0 0 28px rgba(233, 196, 106, 0.28)',
      heading: '#E9C46A',
      subheading: '#2A9D8F',
    },
    assets: {
      svg: '/brand/characters/core.svg',
      viewBox: '0 0 128 128',
    },
    expressions: {
      idle: {
        animation: 'core-idle 5.5s ease-in-out infinite',
        scale: 1,
        haloOpacity: 0.30,
        statusColor: '#E9C46A',
        description: 'Motor de inteligência pronto para análise sob demanda',
      },
      listening: {
        animation: 'core-listening 1.6s ease-in-out infinite',
        scale: 1.04,
        haloOpacity: 0.58,
        statusColor: '#2A9D8F',
        description: 'Recebendo contexto comercial e parâmetros do pedido',
      },
      processing: {
        animation: 'core-synapse-fire 1s cubic-bezier(0.4, 0, 0.2, 1) infinite',
        scale: 1.03,
        haloOpacity: 0.70,
        statusColor: '#F4A261',
        description: 'Gerando síntese e recomendações personalizadas',
      },
      speaking: {
        animation: 'core-speaking 2s ease-in-out infinite',
        scale: 1.03,
        haloOpacity: 0.55,
        statusColor: '#E9C46A',
        description: 'Entregando diagnóstico e plano de ação',
      },
      success: {
        animation: 'core-success 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) forwards',
        scale: 1.06,
        haloOpacity: 0.75,
        statusColor: '#2A9D8F',
        description: 'Análise concluída e pronta para uso',
      },
      error: {
        animation: 'core-error 0.5s ease-in-out',
        scale: 0.98,
        haloOpacity: 0.65,
        statusColor: '#E76F51',
        description: 'Interrupção temporária no processamento cognitivo',
      },
    },
  },
  spark: {
    id: 'spark',
    name: 'Spark',
    pillar: 'PILAR 07 — AUTOMAÇÃO & CONECTIVIDADE',
    module: 'automations',
    role: 'Engenheiro de Integrações',
    ariaLabel: 'Spark, módulo de automações, conectores e integrações',
    command: 'Ei Spark',
    archetype: 'Engrenagens de Automação & Gatilhos',
    palette: {
      primary: '#2A9D8F',
      primaryRgb: '42, 157, 143',
      secondary: '#E9C46A',
      secondaryRgb: '233, 196, 106',
      accent: '#E76F51',
      gradientDark: 'linear-gradient(135deg, rgba(42, 157, 143, 0.24) 0%, rgba(233, 196, 106, 0.14) 100%)',
      gradientLight: 'linear-gradient(135deg, rgba(42, 157, 143, 0.14) 0%, rgba(233, 196, 106, 0.10) 100%)',
      halo: '0 0 28px rgba(42, 157, 143, 0.28)',
      heading: '#E9C46A',
      subheading: '#2A9D8F',
    },
    assets: {
      svg: '/brand/characters/spark.svg',
      viewBox: '0 0 128 128',
    },
    expressions: {
      idle: {
        animation: 'spark-idle 4.5s ease-in-out infinite',
        scale: 1,
        haloOpacity: 0.28,
        statusColor: '#2A9D8F',
        description: 'Fluxos automáticos e webhooks em operação estável',
      },
      listening: {
        animation: 'spark-listening 1.4s ease-in-out infinite',
        scale: 1.04,
        haloOpacity: 0.58,
        statusColor: '#E9C46A',
        description: 'Aguardando evento de gatilho externo',
      },
      processing: {
        animation: 'spark-pulse-rapid 0.8s ease-in-out infinite alternate',
        scale: 1.03,
        haloOpacity: 0.68,
        statusColor: '#F4A261',
        description: 'Executando sincronização entre plataformas',
      },
      speaking: {
        animation: 'spark-speaking 1.8s ease-in-out infinite',
        scale: 1.03,
        haloOpacity: 0.52,
        statusColor: '#2A9D8F',
        description: 'Reportando status das integrações conectadas',
      },
      success: {
        animation: 'spark-success 0.7s cubic-bezier(0.34, 1.56, 0.64, 1) forwards',
        scale: 1.07,
        haloOpacity: 0.75,
        statusColor: '#2A9D8F',
        description: 'Sincronização e disparo confirmados',
      },
      error: {
        animation: 'spark-error 0.5s ease-in-out',
        scale: 0.98,
        haloOpacity: 0.65,
        statusColor: '#E76F51',
        description: 'Falha de conectividade em conector configurado',
      },
    },
  },
  echo: {
    id: 'echo',
    name: 'Echo',
    pillar: 'PILAR 08 — ENGAJAMENTO COMERCIAL',
    module: 'voice-hub',
    role: 'Especialista em Voz',
    ariaLabel: 'Echo, módulo de voz comercial, simulações de roleplay e atendimento',
    command: 'Ei Echo',
    archetype: 'Microfone de Estúdio & Ondas Acústicas',
    palette: {
      primary: '#E76F51',
      primaryRgb: '231, 111, 81',
      secondary: '#F4A261',
      secondaryRgb: '244, 162, 97',
      accent: '#E9C46A',
      gradientDark: 'linear-gradient(135deg, rgba(231, 111, 81, 0.24) 0%, rgba(244, 162, 97, 0.14) 100%)',
      gradientLight: 'linear-gradient(135deg, rgba(231, 111, 81, 0.14) 0%, rgba(244, 162, 97, 0.10) 100%)',
      halo: '0 0 28px rgba(231, 111, 81, 0.28)',
      heading: '#E9C46A',
      subheading: '#E76F51',
    },
    assets: {
      svg: '/brand/characters/echo.svg',
      viewBox: '0 0 128 128',
    },
    expressions: {
      idle: {
        animation: 'echo-idle 5.5s ease-in-out infinite',
        scale: 1,
        haloOpacity: 0.28,
        statusColor: '#E76F51',
        description: 'Canal de voz e simulador prontos para sessão',
      },
      listening: {
        animation: 'echo-listening 1.5s ease-in-out infinite',
        scale: 1.04,
        haloOpacity: 0.58,
        statusColor: '#2A9D8F',
        description: 'Captando fala e entonação em tempo real',
      },
      processing: {
        animation: 'echo-equalize 1s ease-in-out infinite',
        scale: 1.03,
        haloOpacity: 0.68,
        statusColor: '#F4A261',
        description: 'Analisando objeções e ritmo da conversa',
      },
      speaking: {
        animation: 'echo-speaking 1.8s ease-in-out infinite',
        scale: 1.04,
        haloOpacity: 0.55,
        statusColor: '#E76F51',
        description: 'Respondendo em simulação de diálogo comercial',
      },
      success: {
        animation: 'echo-success 0.75s cubic-bezier(0.34, 1.56, 0.64, 1) forwards',
        scale: 1.06,
        haloOpacity: 0.75,
        statusColor: '#2A9D8F',
        description: 'Sessão de voz avaliada com feedback completo',
      },
      error: {
        animation: 'echo-error 0.5s ease-in-out',
        scale: 0.98,
        haloOpacity: 0.65,
        statusColor: '#E76F51',
        description: 'Sem captação de áudio ou microfone indisponível',
      },
    },
  },
  sudo: {
    id: 'sudo',
    name: 'Sudo',
    pillar: 'ADMINISTRAÇÃO',
    module: 'settings',
    role: 'Controlador de Sistema',
    ariaLabel: 'Sudo, módulo de governança, permissões e configurações do sistema',
    command: 'Ei Sudo',
    archetype: 'Escudo de Governança & Cadeado de Segurança',
    palette: {
      primary: '#264653',
      primaryRgb: '38, 70, 83',
      secondary: '#E9C46A',
      secondaryRgb: '233, 196, 106',
      accent: '#2A9D8F',
      gradientDark: 'linear-gradient(135deg, rgba(42, 157, 143, 0.22) 0%, rgba(233, 196, 106, 0.14) 100%)',
      gradientLight: 'linear-gradient(135deg, rgba(38, 70, 83, 0.14) 0%, rgba(233, 196, 106, 0.10) 100%)',
      halo: '0 0 28px rgba(38, 70, 83, 0.30)',
      heading: '#E9C46A',
      subheading: '#F4A261',
    },
    assets: {
      svg: '/brand/characters/sudo.svg',
      viewBox: '0 0 128 128',
    },
    expressions: {
      idle: {
        animation: 'sudo-idle 6s ease-in-out infinite',
        scale: 1,
        haloOpacity: 0.28,
        statusColor: '#2A9D8F',
        description: 'Controles de segurança e permissões verificados',
      },
      listening: {
        animation: 'sudo-listening 1.6s ease-in-out infinite',
        scale: 1.04,
        haloOpacity: 0.55,
        statusColor: '#E9C46A',
        description: 'Validando credenciais e escopo de acesso',
      },
      processing: {
        animation: 'sudo-encrypt 1.2s cubic-bezier(0.4, 0, 0.2, 1) infinite',
        scale: 1.02,
        haloOpacity: 0.65,
        statusColor: '#F4A261',
        description: 'Aplicando políticas de governança e auditoria',
      },
      speaking: {
        animation: 'sudo-speaking 2s ease-in-out infinite',
        scale: 1.03,
        haloOpacity: 0.50,
        statusColor: '#2A9D8F',
        description: 'Apresentando relatório de conformidade',
      },
      success: {
        animation: 'sudo-success 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) forwards',
        scale: 1.06,
        haloOpacity: 0.72,
        statusColor: '#2A9D8F',
        description: 'Configurações de segurança aplicadas com sucesso',
      },
      error: {
        animation: 'sudo-error 0.5s ease-in-out',
        scale: 0.98,
        haloOpacity: 0.65,
        statusColor: '#E76F51',
        description: 'Acesso restrito ou falha de validação',
      },
    },
  },
} as const;

export function getCharacter(id: CharacterId): CharacterDefinition {
  return BIRTHHUB_CHARACTERS[id];
}

export function listCharacters(): CharacterDefinition[] {
  return Object.values(BIRTHHUB_CHARACTERS);
}
