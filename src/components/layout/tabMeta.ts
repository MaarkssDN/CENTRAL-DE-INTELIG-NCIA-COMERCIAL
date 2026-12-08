import type { ComponentType } from 'react';
import {
  NavDashboardIcon,
  NavProspectIcon,
  NavPipelineIcon,
  NavDecisionMakersIcon,
  NavCompaniesIcon,
  NavAgendaIcon,
  NavAnalyticsIcon,
  NavWinLossIcon,
  NavCalendarIcon,
  NavNotificationsIcon,
  NavCommercialIntelIcon,
  NavRoleplayIcon,
  NavQualificationMatrixIcon,
  NavObjectionsMatrixIcon,
  NavChatbookIcon,
  NavAiHubIcon,
  NavMarketIntelIcon,
  NavAcademyIcon,
  NavBitrixGuideIcon,
  NavIntegrationsIcon,
  NavReportsIcon,
  NavKnowledgeIcon,
  NavDocEditorIcon,
  NavAutomationsIcon,
  NavAiUsageIcon,
  NavExtractorIcon,
  NavTeamIcon,
  NavSettingsIcon,
} from '../icons/PremiumIcons';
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
  icon: ComponentType<{ className?: string; size?: number }>;
  character: CharacterId;
  pillar: string;
}

/** Metadados (rótulo + ícone + personagem + pilar) de cada módulo navegável. */
export const TAB_META: Record<TabType, TabMetaEntry> = {
  dashboard: {
    label: 'Painel Central',
    icon: NavDashboardIcon,
    character: 'vanguard',
    pillar: 'Pilar 04 · Performance Comercial',
  },
  commercial_intelligence: {
    label: 'Comercial Inteligente',
    icon: NavCommercialIntelIcon,
    character: 'oracle',
    pillar: 'Pilar 05 · Previsibilidade Comercial',
  },
  prospect: {
    label: 'Prospecção',
    icon: NavProspectIcon,
    character: 'nexus',
    pillar: 'Pilar 02 · Inteligência de Mercado',
  },
  crm: {
    label: 'Pipeline CRM',
    icon: NavPipelineIcon,
    character: 'orbit',
    pillar: 'Pilar 01 · Hub Comercial',
  },
  contacts: {
    label: 'Decisores',
    icon: NavDecisionMakersIcon,
    character: 'orbit',
    pillar: 'Pilar 01 · Hub Comercial',
  },
  companies: {
    label: 'Empresas',
    icon: NavCompaniesIcon,
    character: 'orbit',
    pillar: 'Pilar 01 · Hub Comercial',
  },
  activities: {
    label: 'Agenda',
    icon: NavAgendaIcon,
    character: 'aria',
    pillar: 'Pilar 03 · Orquestração de Vendas',
  },
  roleplay: {
    label: 'Roleplay',
    icon: NavRoleplayIcon,
    character: 'echo',
    pillar: 'Pilar 08 · Engajamento Comercial',
  },
  qualification_matrix: {
    label: 'Matriz de Qualificação',
    icon: NavQualificationMatrixIcon,
    character: 'aria',
    pillar: 'Pilar 03 · Orquestração de Vendas',
  },
  objections_matrix: {
    label: 'Matriz de Objeções',
    icon: NavObjectionsMatrixIcon,
    character: 'echo',
    pillar: 'Pilar 08 · Engajamento Comercial',
  },
  intelligence: {
    label: 'Hub de IA',
    icon: NavAiHubIcon,
    character: 'core',
    pillar: 'Pilar 06 · Inteligência Artificial',
  },
  'market-intelligence': {
    label: 'Market Intelligence',
    icon: NavMarketIntelIcon,
    character: 'nexus',
    pillar: 'Pilar 02 · Inteligência de Mercado',
  },
  topic_training: {
    label: 'Academy',
    icon: NavAcademyIcon,
    character: 'aria',
    pillar: 'Pilar 03 · Orquestração de Vendas',
  },
  bitrix: {
    label: 'Guia Bitrix24',
    icon: NavBitrixGuideIcon,
    character: 'spark',
    pillar: 'Pilar 07 · Automação & Conectividade',
  },
  reports: {
    label: 'Relatórios IA',
    icon: NavReportsIcon,
    character: 'oracle',
    pillar: 'Pilar 05 · Previsibilidade Comercial',
  },
  enrich: {
    label: 'Enriquecer',
    icon: NavExtractorIcon,
    character: 'nexus',
    pillar: 'Pilar 02 · Inteligência de Mercado',
  },
  chatbook: {
    label: 'Chatbook',
    icon: NavChatbookIcon,
    character: 'aria',
    pillar: 'Pilar 03 · Orquestração de Vendas',
  },
  prompts: {
    label: 'Commercial OS',
    icon: NavAiHubIcon,
    character: 'core',
    pillar: 'Pilar 06 · Inteligência Artificial',
  },
  integrations: {
    label: 'Integrações',
    icon: NavIntegrationsIcon,
    character: 'spark',
    pillar: 'Pilar 07 · Automação & Conectividade',
  },
  knowledge: {
    label: 'Base de Conhecimento',
    icon: NavKnowledgeIcon,
    character: 'core',
    pillar: 'Pilar 06 · Inteligência Artificial',
  },
  analytics: {
    label: 'Analytics',
    icon: NavAnalyticsIcon,
    character: 'nexus',
    pillar: 'Pilar 02 · Inteligência de Mercado',
  },
  winloss: {
    label: 'Win/Loss',
    icon: NavWinLossIcon,
    character: 'vanguard',
    pillar: 'Pilar 04 · Performance Comercial',
  },
  calendar: {
    label: 'Calendário',
    icon: NavCalendarIcon,
    character: 'aria',
    pillar: 'Pilar 03 · Orquestração de Vendas',
  },
  notifications: {
    label: 'Notificações',
    icon: NavNotificationsIcon,
    character: 'orbit',
    pillar: 'Pilar 01 · Hub Comercial',
  },
  automations: {
    label: 'Automações',
    icon: NavAutomationsIcon,
    character: 'spark',
    pillar: 'Pilar 07 · Automação & Conectividade',
  },
  usage: {
    label: 'Consumo de IA',
    icon: NavAiUsageIcon,
    character: 'sudo',
    pillar: 'Administração & Governança',
  },
  editor: {
    label: 'Editor de Documentos',
    icon: NavDocEditorIcon,
    character: 'aria',
    pillar: 'Pilar 03 · Orquestração de Vendas',
  },
  team: {
    label: 'Equipe',
    icon: NavTeamIcon,
    character: 'sudo',
    pillar: 'Administração & Governança',
  },
  settings: {
    label: 'Configurações',
    icon: NavSettingsIcon,
    character: 'sudo',
    pillar: 'Administração & Governança',
  },
};

export function pathForTab(tab: string): string {
  if (tab === 'dashboard') return '/app';
  return `/app/${tab}`;
}
