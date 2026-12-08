import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
    Radar, KanbanSquare, TrendingUp, Handshake, Clock,
    Phone, Mail, MessageCircle, Users, MapPin, RefreshCw, CheckSquare, Activity as ActivityIcon, AlertTriangle,
} from 'lucide-react';
import { ClockCalendarWidget } from '../../../components/ui/ClockCalendarWidget';
import { LiveStatsWidget } from '../../../components/ui/LiveStatsWidget';
import { CharacterAvatar } from '../../../components/ui/CharacterAvatar';
import { WindowCard } from '../../../components/ui/WindowCard';
import { useAuth } from '../../../contexts/AuthContext';
import { useAnalytics, useActivities } from '../../../hooks/useDatabase';

const TYPE_ICONS: Record<string, React.JSX.Element> = {
    'ligação': <Phone className="w-4 h-4" />,
    'e-mail': <Mail className="w-4 h-4" />,
    'whatsapp': <MessageCircle className="w-4 h-4" />,
    'reunião': <Users className="w-4 h-4" />,
    'visita': <MapPin className="w-4 h-4" />,
    'follow-up': <RefreshCw className="w-4 h-4" />,
    'tarefa': <CheckSquare className="w-4 h-4" />,
};

function greeting() {
    const hour = new Date().getHours();
    if (hour < 12) return 'Bom dia';
    if (hour < 18) return 'Boa tarde';
    return 'Boa noite';
}

export function SinglePageDashboard() {
    const navigate = useNavigate();
    const { currentUser } = useAuth();

    const { data: stats, loading: statsLoading, error: statsError, refetch: refetchStats } = useAnalytics();

    const today = new Date().toISOString().split('T')[0];
    const tomorrow = new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString().split('T')[0];
    const { activities: todayActivities, loading: agendaLoading, error: agendaError, refetch: refetchAgenda } = useActivities({ from: today, to: tomorrow, limit: 20 });
    const sortedAgenda = [...todayActivities].sort((a, b) => (a.time || '').localeCompare(b.time || ''));

    const todayLabel = new Date().toLocaleDateString('pt-BR', { weekday: 'long', day: '2-digit', month: 'long' }).toUpperCase();

    const kpis = [
        {
            label: 'Leads Qualificados',
            value: stats ? stats.totalLeads.toLocaleString('pt-BR') : '—',
            icon: <Radar className="w-5 h-5" />,
        },
        {
            label: 'Taxa de Conversão',
            value: stats ? `${stats.conversionRate.toFixed(1)}%` : '—',
            icon: <Handshake className="w-5 h-5" />,
        },
        {
            label: 'Atividades Pendentes',
            value: stats ? stats.pendingActivities.toLocaleString('pt-BR') : '—',
            icon: <TrendingUp className="w-5 h-5" />,
        },
        {
            label: 'Fechados no Mês',
            value: stats ? stats.closedThisMonth.toLocaleString('pt-BR') : '—',
            icon: <Clock className="w-5 h-5" />,
        },
    ];

    return (
        <div className="flex-1 overflow-y-auto bg-transparent flex flex-col items-center relative min-h-screen font-sans p-4 md:p-8 space-y-6">
            <div className="w-full max-w-7xl space-y-6">

                {/* Cabeçalho de saudação */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                    <div className="flex items-center gap-4">
                        <CharacterAvatar character="vanguard" size="lg" state="idle" />
                        <div>
                            <p className="text-[11px] font-mono font-bold uppercase tracking-widest text-[#2A9D8F] mb-1">{todayLabel}</p>
                            <h1 className="text-2xl font-black font-display text-[var(--color-title)]">{greeting()}, {currentUser?.name?.split(' ')[0] || 'Usuário'}</h1>
                            <p data-subtitle="true" className="text-sm text-[var(--color-subtitle)] mt-1">Resumo da operação Birth Hub 360° • Revenue Intelligence de hoje.</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-3">
                        <button
                            onClick={() => navigate('/app/prospect')}
                            className="flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-sm bg-[#2A9D8F] text-[#FEF8E8] shadow-card hover:brightness-110 transition-all cursor-pointer"
                        >
                            <Radar className="w-4 h-4" /> Nova varredura
                        </button>
                        <button
                            onClick={() => navigate('/app/crm')}
                            className="flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-sm bg-surface border border-line text-[var(--color-title)] hover:bg-surface-2 transition-all cursor-pointer"
                        >
                            <KanbanSquare className="w-4 h-4" /> Abrir pipeline
                        </button>
                    </div>
                </div>

                {/* Tiras de KPIs */}
                {statsError ? (
                    <WindowCard fluid className="border-[#E76F51]/50" contentClassName="px-4 pb-4 pt-1 flex items-center justify-between gap-3">
                        <div className="flex items-center gap-2.5 text-sm text-[var(--color-subtitle)]">
                            <AlertTriangle className="w-4 h-4 shrink-0 text-[#E76F51]" />
                            Não foi possível carregar as métricas agora.
                        </div>
                        <button
                            onClick={() => refetchStats()}
                            className="text-xs font-bold text-[var(--color-title)] hover:underline cursor-pointer shrink-0"
                        >
                            Tentar novamente
                        </button>
                    </WindowCard>
                ) : (
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                        {kpis.map((kpi) => (
                            <motion.div
                                key={kpi.label}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                            >
                                <WindowCard fluid contentClassName="px-5 pb-5 pt-1">
                                    <div className="flex items-center justify-between mb-3">
                                        <div className="p-2 rounded-xl bg-surface-2 border border-line text-brand">{kpi.icon}</div>
                                    </div>
                                    <p className="text-xl font-black font-mono text-[var(--color-title)] tabular-nums">{statsLoading ? '—' : kpi.value}</p>
                                    <p data-subtitle="true" className="text-[11px] font-semibold text-[var(--color-subtitle)] mt-1 uppercase tracking-wide">{kpi.label}</p>
                                </WindowCard>
                            </motion.div>
                        ))}
                    </div>
                )}

                {/* Agenda de hoje */}
                <WindowCard fluid contentClassName="px-6 pb-6 pt-1">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-sm font-black font-display text-[var(--color-title)]">Agenda de hoje</h3>
                        <button
                            onClick={() => navigate('/app/activities')}
                            className="text-xs font-bold text-brand hover:text-[var(--color-title)] hover:underline cursor-pointer transition-colors"
                        >
                            Ver agenda completa
                        </button>
                    </div>

                    {agendaLoading ? (
                        <p data-subtitle="true" className="text-sm text-[var(--color-subtitle)]">Carregando compromissos...</p>
                    ) : agendaError ? (
                        <div className="flex items-center justify-between gap-3">
                            <div className="flex items-center gap-2.5 text-sm text-[var(--color-subtitle)]">
                                <AlertTriangle className="w-4 h-4 shrink-0 text-[#E76F51]" />
                                Não foi possível carregar a agenda de hoje.
                            </div>
                            <button
                                onClick={() => refetchAgenda()}
                                className="text-xs font-bold text-[var(--color-title)] hover:underline cursor-pointer shrink-0"
                            >
                                Tentar novamente
                            </button>
                        </div>
                    ) : sortedAgenda.length === 0 ? (
                        <p data-subtitle="true" className="text-sm text-[var(--color-subtitle)]">Nenhum compromisso agendado para hoje.</p>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                            {sortedAgenda.map((a) => (
                                <div key={a.id} className="flex items-start gap-3 p-3.5 rounded-[8px] bg-surface-2 border border-line">
                                    <div className="p-2 rounded-lg bg-surface border border-line text-[var(--color-title)] shrink-0">
                                        {TYPE_ICONS[a.type?.toLowerCase()] ?? <ActivityIcon className="w-4 h-4" />}
                                    </div>
                                    <div className="min-w-0">
                                        <p className="text-xs font-mono font-bold text-brand">{a.time || '—'}</p>
                                        <p className="text-sm font-bold text-[var(--color-title)] truncate">{a.type}{a.owner ? ` · ${a.owner}` : ''}</p>
                                        {a.observations && (
                                            <p data-subtitle="true" className="text-xs text-[var(--color-subtitle)] mt-0.5 line-clamp-2">{a.observations}</p>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </WindowCard>

                <ClockCalendarWidget />

                <LiveStatsWidget />

            </div>
        </div>
    );
}
