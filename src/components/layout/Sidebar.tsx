import {
  Home,
  LayoutTemplate,
  Search,
  Users,
  Building2,
  Activity,
  BookOpen,
  Layers,
  FileBarChart,
  Zap,
  Database,
  BarChart3,
  CalendarDays,
  Bell,
  Cpu,
  Wallet,
  FileText,
  PhoneCall,
  Target,
  Shield,
  MessageSquare,
  UserCog,
  Plug,
  Settings as SettingsIcon,
  Download,
  LineChart,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { Logo } from '../Logo';
import { TabType, TAB_META } from './tabMeta';
import { CharacterAvatar } from '../ui/CharacterAvatar';
import { BIRTHHUB_CHARACTERS } from '../../lib/characters';

interface SidebarProps {
  activeTab: TabType;
  /** Controla a visibilidade em telas < lg, onde a Sidebar vira um painel off-canvas. */
  mobileOpen?: boolean;
  /** Chamado ao fechar a navegação mobile (backdrop, Escape ou seleção de item). */
  onCloseMobile?: () => void;
}

export function Sidebar({ activeTab, mobileOpen = false, onCloseMobile }: SidebarProps) {
  const { isAdmin, canAccessCommercialIntelligence } = useAuth();
  const navigate = useNavigate();

  const activeMeta = TAB_META[activeTab] ?? TAB_META.dashboard;
  const activeCharacter = BIRTHHUB_CHARACTERS[activeMeta.character] ?? BIRTHHUB_CHARACTERS.core;

  const selectTab = (tab: TabType) => {
    navigate(tab === 'dashboard' ? '/app' : `/app/${tab}`);
    onCloseMobile?.();
  };

  const adminTools = [
    { id: 'team' as TabType, label: 'Equipe', icon: <UserCog size={20} /> },
    { id: 'settings' as TabType, label: 'Configurações', icon: <SettingsIcon size={20} /> },
  ];

  const coreTools = [
    { id: 'dashboard' as TabType, label: 'Painel Central', icon: <Home size={20} /> },
    { id: 'prospect' as TabType, label: 'Prospecção', icon: <Search size={20} /> },
    { id: 'crm' as TabType, label: 'Pipeline CRM', icon: <LayoutTemplate size={20} /> },
    { id: 'contacts' as TabType, label: 'Decisores', icon: <Users size={20} /> },
    { id: 'companies' as TabType, label: 'Empresas', icon: <Building2 size={20} /> },
    { id: 'activities' as TabType, label: 'Agenda', icon: <Activity size={20} /> },
    { id: 'analytics' as TabType, label: 'Analytics', icon: <BarChart3 size={20} /> },
    { id: 'winloss' as TabType, label: 'Win/Loss', icon: <Target size={20} /> },
    { id: 'calendar' as TabType, label: 'Calendário', icon: <CalendarDays size={20} /> },
    { id: 'notifications' as TabType, label: 'Notificações', icon: <Bell size={20} /> },
  ];

  const executiveTools = [
    { id: 'commercial_intelligence' as TabType, label: 'Comercial Inteligente', icon: <LineChart size={20} /> },
  ];

  const aiTools = [
    { id: 'roleplay' as TabType, label: 'Roleplay', icon: <PhoneCall size={20} /> },
    { id: 'qualification_matrix' as TabType, label: 'Matriz de Qualificação', icon: <Target size={20} /> },
    { id: 'objections_matrix' as TabType, label: 'Matriz de Objeções', icon: <Shield size={20} /> },
    { id: 'chatbook' as TabType, label: 'Chatbook', icon: <MessageSquare size={20} /> },
    { id: 'intelligence' as TabType, label: 'Hub de IA', icon: <Zap size={20} /> },
    { id: 'market-intelligence' as TabType, label: 'Market Intelligence', icon: <LineChart size={20} /> },
    { id: 'topic_training' as TabType, label: 'Academy', icon: <BookOpen size={20} /> },
    { id: 'bitrix' as TabType, label: 'Guia Bitrix24', icon: <Layers size={20} /> },
    { id: 'integrations' as TabType, label: 'Integrações', icon: <Plug size={20} /> },
    { id: 'reports' as TabType, label: 'Relatórios IA', icon: <FileBarChart size={20} /> },
    { id: 'knowledge' as TabType, label: 'Base de Conhecimento', icon: <Database size={20} /> },
    { id: 'editor' as TabType, label: 'Editor de Documentos', icon: <FileText size={20} /> },
    { id: 'automations' as TabType, label: 'Automações', icon: <Cpu size={20} /> },
    { id: 'usage' as TabType, label: 'Consumo de IA', icon: <Wallet size={20} /> },
  ];

  const externalTools = [
    { label: 'Extrator Bitrix24', href: '/tools/extrator-bitrix.html', icon: <Download size={20} /> },
  ];

  return (
    <aside
      className={`fixed inset-y-0 left-0 z-40 w-64 h-full flex flex-col transition-all duration-300 bg-surface border-r border-line lg:static lg:translate-x-0 ${
        mobileOpen ? 'translate-x-0' : '-translate-x-full'
      }`}
    >
      {/* Brand Identity Header */}
      <div className="p-4 border-b border-line">
        <div className="flex items-center gap-2 mb-3">
          <Logo size={36} showText subtitle="Revenue Intelligence OS" />
        </div>

        {/* Active Pillar Agent Badge */}
        <div className="flex items-center justify-between p-2.5 rounded-[8px] border border-line bg-surface-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <CharacterAvatar character={activeCharacter.id} state="idle" size="sm" showStatusDot />
            <div className="flex flex-col min-w-0">
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[var(--color-subtitle)] truncate">
                {activeCharacter.name} · {activeCharacter.role}
              </span>
              <span className="text-xs font-display font-bold text-[var(--color-title)] truncate">
                Birth Hub 360°
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto py-4 px-3 space-y-6 custom-scrollbar">
        {/* Core Navigation */}
        <div className="space-y-1">
          <p data-subtitle="true" className="px-3 mb-2 text-[10px] font-mono font-black uppercase tracking-widest text-[var(--color-subtitle)]">
            Core Modules
          </p>
          {coreTools.map((tool) => {
            const isActive = activeTab === tool.id;
            return (
              <button
                key={tool.id}
                onClick={() => selectTab(tool.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl font-bold text-sm text-left transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#2A9D8F] text-[#FEF8E8] shadow-md'
                    : 'text-ink hover:bg-surface-2 hover:text-[var(--color-title)]'
                }`}
              >
                <span className={`shrink-0 ${isActive ? 'opacity-100' : 'opacity-80 text-brand'}`}>{tool.icon}</span>
                <span>{tool.label}</span>
              </button>
            );
          })}
        </div>

        {/* Comercial Inteligente — Gestor/Admin */}
        {canAccessCommercialIntelligence && (
          <div className="space-y-1">
            <p data-subtitle="true" className="px-3 mb-2 text-[10px] font-mono font-black uppercase tracking-widest text-[var(--color-subtitle)]">
              Executivo
            </p>
            {executiveTools.map((tool) => {
              const isActive = activeTab === tool.id;
              return (
                <button
                  key={tool.id}
                  onClick={() => selectTab(tool.id)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl font-bold text-sm text-left transition-all cursor-pointer ${
                    isActive
                      ? 'bg-[#2A9D8F] text-[#FEF8E8] shadow-md'
                      : 'text-ink hover:bg-surface-2 hover:text-[var(--color-title)]'
                  }`}
                >
                  <span className={`shrink-0 ${isActive ? 'opacity-100' : 'opacity-80 text-brand'}`}>{tool.icon}</span>
                  <span>{tool.label}</span>
                </button>
              );
            })}
          </div>
        )}

        {/* AI Tools */}
        <div className="space-y-1">
          <p data-subtitle="true" className="px-3 mb-2 text-[10px] font-mono font-black uppercase tracking-widest text-[var(--color-subtitle)]">
            Inteligência
          </p>
          {aiTools.map((tool) => {
            const isActive = activeTab === tool.id;
            return (
              <button
                key={tool.id}
                onClick={() => selectTab(tool.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl font-bold text-sm text-left transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#2A9D8F] text-[#FEF8E8] shadow-md'
                    : 'text-ink hover:bg-surface-2 hover:text-[var(--color-title)]'
                }`}
              >
                <span className={`shrink-0 ${isActive ? 'opacity-100' : 'opacity-80 text-brand'}`}>{tool.icon}</span>
                <span>{tool.label}</span>
              </button>
            );
          })}
        </div>

        {/* Ferramentas externas */}
        <div className="space-y-1">
          <p data-subtitle="true" className="px-3 mb-2 text-[10px] font-mono font-black uppercase tracking-widest text-[var(--color-subtitle)]">
            Ferramentas
          </p>
          {externalTools.map((tool) => (
            <a
              key={tool.href}
              href={tool.href}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl font-bold text-sm text-left transition-all text-ink hover:bg-surface-2 hover:text-[var(--color-title)]"
            >
              <span className="shrink-0 opacity-80 text-brand">{tool.icon}</span>
              <span>{tool.label}</span>
            </a>
          ))}
        </div>

        {/* Admin Tools */}
        {isAdmin && (
          <div className="space-y-1">
            <p data-subtitle="true" className="px-3 mb-2 text-[10px] font-mono font-black uppercase tracking-widest text-[var(--color-subtitle)]">
              Administração
            </p>
            {adminTools.map((tool) => {
              const isActive = activeTab === tool.id;
              return (
                <button
                  key={tool.id}
                  onClick={() => selectTab(tool.id)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl font-bold text-sm text-left transition-all cursor-pointer ${
                    isActive
                      ? 'bg-[#2A9D8F] text-[#FEF8E8] shadow-md'
                      : 'text-ink hover:bg-surface-2 hover:text-[var(--color-title)]'
                  }`}
                >
                  <span className={`shrink-0 ${isActive ? 'opacity-100' : 'opacity-80 text-brand'}`}>{tool.icon}</span>
                  <span>{tool.label}</span>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </aside>
  );
}
