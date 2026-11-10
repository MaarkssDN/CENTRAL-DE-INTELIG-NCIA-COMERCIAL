import {
  Home,
  Search,
  LayoutTemplate,
  Users,
  Building2,
  Activity,
  BookOpen,
  Layers,
  FileBarChart,
  Zap,
  Sparkles,
  MessageSquare,
  Wand2,
  Globe,
  Bell,
  BarChart3,
  CalendarDays,
  Cpu,
  Wallet,
  FileText,
  Database,
  PhoneCall,
  Target,
  Shield,
  UserCog,
  Settings as SettingsIcon,
  LineChart,
} from 'lucide-react';
import type { CharacterId } from '../../lib/characters';

/** Identificador de cada módulo navegável — fonte única usada pela Sidebar, Topbar e Command Palette. */
export type TabType =
  | 'dashboard'
  | 'companies'
  | 'contacts'
  | 'crm'
  | 'activities'
  | 'prospect'
  | 'enrich'
  | 'intelligence'
  | 'market-intelligence'
  | 'prompts'
  | 'chatbook'
  | 'roleplay'
  | 'qualification_matrix'
  | 'objections_matrix'
  | 'topic_training'
  | 'bitrix'
  | 'reports'
  | 'integrations'
  | 'knowledge'
  | 'analytics'
  | 'winloss'
  | 'calendar'
  | 'notifications'
  | 'automations'
  | 'usage'
  | 'editor'
  | 'team'
  | 'settings'
  | 'commercial_intelligence';

export type TabId = TabType;

export interface TabMetaEntry {
  label: string;
  icon: typeof Home;
  character: CharacterId;
  pillar: string;
}

/** Metadados (rótulo + ícone + personagem + pilar) de cada módulo navegável. */
export const TAB_META: Record<TabType, TabMetaEntry> = {
  dashboard: {
    label: 'Painel Central',
    icon: Home,
    character: 'vanguard',
    pillar: 'Pilar 04 · Performance Comercial',
  },
  commercial_intelligence: {
    label: 'Comercial Inteligente',
    icon: LineChart,
    character: 'oracle',
    pillar: 'Pilar 05 · Previsibilidade Comercial',
  },
  prospect: {
    label: 'Prospecção',
    icon: Search,
    character: 'nexus',
    pillar: 'Pilar 02 · Inteligência de Mercado',
  },
  crm: {
    label: 'Pipeline CRM',
    icon: LayoutTemplate,
    character: 'orbit',
    pillar: 'Pilar 01 · Hub Comercial',
  },
  contacts: {
    label: 'Decisores',
    icon: Users,
    character: 'orbit',
    pillar: 'Pilar 01 · Hub Comercial',
  },
  companies: {
    label: 'Empresas',
    icon: Building2,
    character: 'orbit',
    pillar: 'Pilar 01 · Hub Comercial',
  },
  activities: {
    label: 'Agenda',
    icon: Activity,
    character: 'aria',
    pillar: 'Pilar 03 · Orquestração de Vendas',
  },
  roleplay: {
    label: 'Roleplay',
    icon: PhoneCall,
    character: 'echo',
    pillar: 'Pilar 08 · Engajamento Comercial',
  },
  qualification_matrix: {
    label: 'Matriz de Qualificação',
    icon: Target,
    character: 'aria',
    pillar: 'Pilar 03 · Orquestração de Vendas',
  },
  objections_matrix: {
    label: 'Matriz de Objeções',
    icon: Shield,
    character: 'echo',
    pillar: 'Pilar 08 · Engajamento Comercial',
  },
  intelligence: {
    label: 'Hub de IA',
    icon: Zap,
    character: 'core',
    pillar: 'Pilar 06 · Inteligência Artificial',
  },
  'market-intelligence': {
    label: 'Market Intelligence',
    icon: LineChart,
    character: 'nexus',
    pillar: 'Pilar 02 · Inteligência de Mercado',
  },
  topic_training: {
    label: 'Academy',
    icon: BookOpen,
    character: 'aria',
    pillar: 'Pilar 03 · Orquestração de Vendas',
  },
  bitrix: {
    label: 'Guia Bitrix24',
    icon: Layers,
    character: 'spark',
    pillar: 'Pilar 07 · Automação & Conectividade',
  },
  reports: {
    label: 'Relatórios IA',
    icon: FileBarChart,
    character: 'oracle',
    pillar: 'Pilar 05 · Previsibilidade Comercial',
  },
  enrich: {
    label: 'Enriquecer',
    icon: Sparkles,
    character: 'nexus',
    pillar: 'Pilar 02 · Inteligência de Mercado',
  },
  chatbook: {
    label: 'Chatbook',
    icon: MessageSquare,
    character: 'aria',
    pillar: 'Pilar 03 · Orquestração de Vendas',
  },
  prompts: {
    label: 'Commercial OS',
    icon: Wand2,
    character: 'core',
    pillar: 'Pilar 06 · Inteligência Artificial',
  },
  integrations: {
    label: 'Integrações',
    icon: Globe,
    character: 'spark',
    pillar: 'Pilar 07 · Automação & Conectividade',
  },
  knowledge: {
    label: 'Base de Conhecimento',
    icon: Database,
    character: 'core',
    pillar: 'Pilar 06 · Inteligência Artificial',
  },
  analytics: {
    label: 'Analytics',
    icon: BarChart3,
    character: 'nexus',
    pillar: 'Pilar 02 · Inteligência de Mercado',
  },
  winloss: {
    label: 'Win/Loss',
    icon: Target,
    character: 'vanguard',
    pillar: 'Pilar 04 · Performance Comercial',
  },
  calendar: {
    label: 'Calendário',
    icon: CalendarDays,
    character: 'aria',
    pillar: 'Pilar 03 · Orquestração de Vendas',
  },
  notifications: {
    label: 'Notificações',
    icon: Bell,
    character: 'orbit',
    pillar: 'Pilar 01 · Hub Comercial',
  },
  automations: {
    label: 'Automações',
    icon: Cpu,
    character: 'spark',
    pillar: 'Pilar 07 · Automação & Conectividade',
  },
  usage: {
    label: 'Consumo de IA',
    icon: Wallet,
    character: 'sudo',
    pillar: 'Administração & Governança',
  },
  editor: {
    label: 'Editor de Documentos',
    icon: FileText,
    character: 'aria',
    pillar: 'Pilar 03 · Orquestração de Vendas',
  },
  team: {
    label: 'Equipe',
    icon: UserCog,
    character: 'sudo',
    pillar: 'Administração & Governança',
  },
  settings: {
    label: 'Configurações',
    icon: SettingsIcon,
    character: 'sudo',
    pillar: 'Administração & Governança',
  },
};

export function pathForTab(tab: string): string {
  if (tab === 'dashboard') return '/app';
  return `/app/${tab}`;
}
