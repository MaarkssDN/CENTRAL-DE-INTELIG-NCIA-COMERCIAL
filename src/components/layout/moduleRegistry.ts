import { LayoutDashboard, ShieldCheck, type LucideIcon } from 'lucide-react';
import { createElement, type ComponentType, type SVGProps } from 'react';
import {
  AIIcon,
  AutomationIcon,
  ForecastIcon,
  HubIcon,
  IntelligenceIcon,
  OrchestrationIcon,
  PerformanceIcon,
} from '../brand/PillarIcons.js';
import type { NavAccent, TabType } from './tabMeta.js';

/**
 * Registro canônico dos 11 módulos oficiais do Birthub 360° — taxonomia do
 * BIRTHUB360_DOCUMENTO_MESTRE_OFICIAL_V4: 8 Pilares (P01–P08) + 3 Módulos
 * complementares (M09–M11). O "Hub" é o centro neural da plataforma (Command
 * Center + Meu Espaço), não um dos 11 módulos — vive fora da numeração oficial.
 *
 * Cada módulo é um workspace independente: a Sidebar global virou um rail de
 * módulos + painel contextual (`Sidebar.tsx`), e os destinos internos de cada
 * módulo são `items` aqui — nunca estado local sem rota (toda tela continua
 * deep-linkável em /app/*).
 */

export type ModuleId =
  | 'hub'
  | 'p01'
  | 'p02'
  | 'p03'
  | 'p04'
  | 'p05'
  | 'p06'
  | 'p07'
  | 'p08'
  | 'm09'
  | 'm10'
  | 'm11';

export type ModuleIcon = ComponentType<
  SVGProps<SVGSVGElement> & { isActive?: boolean; className?: string }
>;

/**
 * Adapta ícones lucide ao contrato `ModuleIcon` (que aceita `isActive` para os
 * PillarIcons animados) sem vazar a prop para o DOM — lucide faz spread de
 * props no <svg> e `isActive` geraria warning de atributo desconhecido.
 */
function asModuleIcon(Icon: LucideIcon): ModuleIcon {
  const Wrapped = ({
    isActive: _isActive,
    className,
    ...rest
  }: SVGProps<SVGSVGElement> & { isActive?: boolean }) =>
    createElement(Icon, { className, ...rest });
  Wrapped.displayName = `ModuleIcon(${Icon.displayName ?? 'lucide'})`;
  return Wrapped;
}

export interface ModuleNavItem {
  /** TabType dono do destino — resolve meta (label/ícone) e activeTab da rota. */
  tab: TabType;
  /** Rótulo exibido; default = TAB_META[tab].label. */
  label?: string;
  /** Sub-rota real sob /app (ex.: `market-intelligence/hub`). Sem path → `/app/<tab>`. */
  path?: string;
  /** Query string anexada à rota (ex.: `view=decisores`). */
  query?: string;
  /** Agrupa itens sob um subtítulo dentro do painel do módulo. */
  section?: string;
  /** Gate de visibilidade equivalente ao da antiga sidebarSections. */
  requires?: 'copilotoIa' | 'commercialIntelligence' | 'operations' | 'admin';
}

export interface ProductModule {
  id: ModuleId;
  /** Código oficial do Documento Mestre (P01–P08, M09–M11); Hub não tem código. */
  code: string;
  label: string;
  tagline: string;
  icon: ModuleIcon;
  accent: NavAccent;
  /** Rota de entrada do módulo. `null` = módulo sem workspace web (M10 mobile). */
  home: string | null;
  /** Destino fora de /app (M11 Social Selling é rota top-level com RequireModuleAccess). */
  external?: boolean;
  /** 'mobile' = módulo existe apenas no app Capacitor; rail informa, não navega. */
  availability?: 'web' | 'mobile';
  items: ModuleNavItem[];
  /** TabTypes que ativam o módulo mesmo sem item de nav correspondente (ex.: settings_*). */
  extraTabs?: TabType[];
  /** Prefixos de rota extras que pertencem ao módulo (rotas sem TabType). */
  extraPaths?: string[];
}

export interface ModuleNavPermissions {
  canAccessCommercialIntelligence?: boolean;
  canAccessCopilotoIa?: boolean;
  canManageOperations?: boolean;
  isAdmin?: boolean;
}

const item = (tab: TabType, label?: string, extra?: Partial<ModuleNavItem>): ModuleNavItem => ({
  tab,
  label,
  ...extra,
});

export const HUB_MODULE: ProductModule = {
  id: 'hub',
  code: 'HUB',
  label: 'Hub Central',
  tagline: 'Command Center e Operação Diária',
  icon: asModuleIcon(LayoutDashboard),
  accent: 'gold',
  home: '/app',
  items: [
    item('dashboard', 'Painel Central', { path: '' }),
    item('notifications', 'Notificações'),
  ],
};

export const PRODUCT_MODULES: ProductModule[] = [
  {
    id: 'p01',
    code: 'P01',
    label: 'Hub Comercial',
    tagline: 'CRM 360°, negócios e relacionamentos',
    icon: HubIcon,
    accent: 'blue',
    home: '/app/crm',
    extraTabs: ['settings_hub'],
    // MEL-30/Onda 4: settings_* legadas redirecionam para /app/settings/pillars/<slug>;
    // o prefixo mantém o realce do módulo correto na rota canônica do hub.
    extraPaths: ['settings/pillars/hub'],
    items: [
      item('crm', 'Pipeline CRM'),
      { tab: 'companies', label: 'Empresas', section: 'Relacionamento' },
      item('contacts', 'Decisores & Contatos'),
    ],
  },
  {
    id: 'p02',
    code: 'P02',
    label: 'Inteligência de Mercado',
    tagline: 'Prospecção, LDR e dossiês de conta',
    icon: IntelligenceIcon,
    accent: 'teal',
    home: '/app/prospect',
    extraTabs: ['settings_market'],
    extraPaths: ['settings/pillars/market'],
    items: [
      item('prospect', 'Prospecção'),
      { tab: 'market-intelligence', label: 'Market Intelligence' },
    ],
  },
  {
    id: 'p03',
    code: 'P03',
    label: 'Orquestração de Vendas',
    tagline: 'Rotinas, treinamento e conteúdo',
    icon: OrchestrationIcon,
    accent: 'violet',
    home: '/app/activities',
    extraTabs: ['settings_sales'],
    extraPaths: ['settings/pillars/sales'],
    items: [
      {
        tab: 'activities',
        label: 'Agenda & Atividades',
        section: 'Rotina Comercial',
      },
      item('calendar', 'Calendário'),
      {
        tab: 'roleplay',
        label: 'Roleplay IA',
        section: 'Treinamento',
      },
      item('qualification_matrix', 'Matriz de Qualificação'),
      item('objections_matrix', 'Matriz de Objeções'),
      item('topic_training', 'Academy'),
      {
        tab: 'chatbook',
        label: 'Chatbook',
        section: 'Conteúdo & Ajuda',
      },
      item('editor', 'Editor de Documentos'),
    ],
  },
  {
    id: 'p04',
    code: 'P04',
    label: 'Performance Comercial',
    tagline: 'Analytics, Win/Loss e relatórios',
    icon: PerformanceIcon,
    accent: 'gold',
    home: '/app/analytics',
    extraTabs: ['settings_performance'],
    extraPaths: ['war-room', 'settings/pillars/performance'],
    items: [
      item('analytics', 'Analytics'),
      item('winloss', 'Win/Loss'),
      item('reports', 'Relatórios IA'),
    ],
  },
  {
    id: 'p05',
    code: 'P05',
    label: 'Previsibilidade Comercial',
    tagline: 'Comercial Inteligente e forecast',
    icon: ForecastIcon,
    accent: 'gold',
    home: '/app/commercial_intelligence',
    extraTabs: ['settings_predictability'],
    extraPaths: ['settings/pillars/predictability'],
    items: [
      {
        tab: 'commercial_intelligence',
        label: 'Comercial Inteligente',
        requires: 'commercialIntelligence',
      },
    ],
  },
  {
    id: 'p06',
    code: 'P06',
    label: 'Inteligência Artificial',
    tagline: 'Hub de IA e base de conhecimento',
    icon: AIIcon,
    accent: 'iris',
    home: '/app/intelligence',
    extraTabs: ['settings_ai'],
    extraPaths: ['settings/pillars/ai'],
    items: [
      item('intelligence', 'Hub de IA'),
      { tab: 'knowledge', label: 'Base de Conhecimento' },
    ],
  },
  {
    id: 'p07',
    code: 'P07',
    label: 'Automação & Conectividade',
    tagline: 'Automações, integrações e Bitrix24',
    icon: AutomationIcon,
    accent: 'blue',
    home: '/app/integrations',
    extraTabs: ['settings_automation'],
    extraPaths: ['settings/pillars/automation'],
    items: [
      {
        tab: 'automations',
        label: 'Automações',
        requires: 'operations',
      },
      {
        tab: 'integrations',
        label: 'Integrações',
        requires: 'operations',
      },
      { tab: 'bitrix', label: 'Guia Prático Bitrix24' },
    ],
  },
  {
    id: 'm09',
    code: 'M09',
    label: 'Admin & Operations',
    tagline: 'Equipe, consumo e configurações',
    icon: asModuleIcon(ShieldCheck),
    accent: 'slate',
    home: '/app/settings',
    extraPaths: ['failover', 'resilience', 'characters'],
    items: [
      { tab: 'team', label: 'Equipe', requires: 'admin' },
      { tab: 'usage', label: 'Consumo de IA', requires: 'admin' },
      item('settings', 'Ajustes Globais'),
    ],
  },
];

export const ALL_MODULES: ProductModule[] = [HUB_MODULE, ...PRODUCT_MODULES];

function itemVisible(itemDef: ModuleNavItem, permissions: ModuleNavPermissions): boolean {
  switch (itemDef.requires) {
    case 'copilotoIa':
      return !!permissions.canAccessCopilotoIa;
    case 'commercialIntelligence':
      return !!permissions.canAccessCommercialIntelligence;
    case 'operations':
      return !!permissions.canManageOperations;
    case 'admin':
      return !!permissions.isAdmin;
    default:
      return true;
  }
}

export function getVisibleModuleItems(
  module: ProductModule,
  permissions: ModuleNavPermissions,
): ModuleNavItem[] {
  return module.items.filter((i) => itemVisible(i, permissions));
}

/** Módulos do rail na ordem oficial (Hub fora — o logo já é o acesso ao Hub). */
export function getRailModules(permissions: ModuleNavPermissions): ProductModule[] {
  return PRODUCT_MODULES.filter((m) => {
    if (m.id === 'm10') return true; // sempre visível: informa que é o app mobile
    if (m.external) return true; // M11: a rota top-level aplica RequireModuleAccess
    return getVisibleModuleItems(m, permissions).length > 0 || m.home !== null;
  });
}

export function navTarget(itemDef: ModuleNavItem): string {
  const base = itemDef.path ?? itemDef.tab;
  return `/app/${base}${itemDef.query ? `?${itemDef.query}` : ''}`;
}

function pathPrefixes(module: ProductModule): string[] {
  const prefixes = module.items.map((i) => i.path ?? i.tab);
  if (module.home) prefixes.push(module.home.replace(/^\/app\/?/, ''));
  if (module.extraPaths) prefixes.push(...module.extraPaths);
  return prefixes.filter(Boolean);
}

function matchesPrefix(appPath: string, prefix: string): boolean {
  return appPath === prefix || appPath.startsWith(`${prefix}/`);
}

/**
 * Resolve o módulo dono da rota atual. Prioridade: prefixo mais longo entre os
 * itens/rotas do módulo; fallback por TabType do primeiro segmento; fallback Hub.
 */
export function getActiveModuleId(pathname: string): ModuleId {
  const appPath = pathname.replace(/^\/app\/?/, '').replace(/\/+$/, '');
  if (!appPath || appPath === 'dashboard' || appPath === 'home') return 'hub';

  let best: { id: ModuleId; length: number } | null = null;
  for (const module of ALL_MODULES) {
    for (const prefix of pathPrefixes(module)) {
      if (matchesPrefix(appPath, prefix) && (!best || prefix.length > best.length)) {
        best = { id: module.id, length: prefix.length };
      }
    }
  }
  if (best) return best.id;

  const firstSegment = appPath.split('/')[0];
  const tab = firstSegment as TabType;
  for (const module of ALL_MODULES) {
    const tabs = new Set<TabType>([...module.items.map((i) => i.tab), ...(module.extraTabs ?? [])]);
    if (tabs.has(tab)) return module.id;
  }
  return 'hub';
}

export function getModuleById(id: ModuleId): ProductModule {
  return ALL_MODULES.find((m) => m.id === id) ?? HUB_MODULE;
}
