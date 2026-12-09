import { motion } from 'framer-motion';
import { AlertTriangle, RotateCw } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import {
  ActFollowUpIcon,
  ActMailIcon,
  ActPhoneIcon,
  ActTaskIcon,
  ActVisitIcon,
  ActWhatsAppIcon,
  KpiClosedIcon,
  KpiConversionIcon,
  KpiLeadsIcon,
  KpiPendingIcon,
  NavAgendaIcon,
  NavDecisionMakersIcon,
  NavPipelineIcon,
  NavProspectIcon,
} from '../../../components/icons/PremiumIcons';
import { Badge } from '../../../components/ui/Badge';
import { Button } from '../../../components/ui/Button';
import { Card } from '../../../components/ui/Card';
import { CharacterAvatar } from '../../../components/ui/CharacterAvatar';
import { ClockCalendarWidget } from '../../../components/ui/ClockCalendarWidget';
import { EmptyState } from '../../../components/ui/EmptyState';
import { LiveStatsWidget } from '../../../components/ui/LiveStatsWidget';
import { Skeleton } from '../../../components/ui/Skeleton';
import { useAuth } from '../../../contexts/AuthContext';
import { useActivities, useAnalytics } from '../../../hooks/useDatabase';
import { useOnlineStatus } from '../../../hooks/useOnlineStatus';

const TYPE_ICONS: Record<string, React.JSX.Element> = {
  ligação: <ActPhoneIcon size={17} />,
  'e-mail': <ActMailIcon size={17} />,
  whatsapp: <ActWhatsAppIcon size={17} />,
  reunião: <NavDecisionMakersIcon size={17} />,
  visita: <ActVisitIcon size={17} />,
  'follow-up': <ActFollowUpIcon size={17} />,
  tarefa: <ActTaskIcon size={17} />,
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
  const isOnline = useOnlineStatus();

  const { data: stats, loading: statsLoading, error: statsError, refetch: refetchStats } = useAnalytics();

  const today = new Date().toISOString().split('T')[0];
  const tomorrow = new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString().split('T')[0];
  const {
    activities: todayActivities,
    loading: agendaLoading,
    error: agendaError,
    refetch: refetchAgenda,
  } = useActivities({ from: today, to: tomorrow, limit: 20 });
  const sortedAgenda = [...todayActivities].sort((a, b) => (a.time || '').localeCompare(b.time || ''));

  const todayLabel = new Date()
    .toLocaleDateString('pt-BR', { weekday: 'long', day: '2-digit', month: 'long' })
    .toUpperCase();

  const kpis = [
    {
      label: 'Leads Qualificados',
      value: stats ? stats.totalLeads.toLocaleString('pt-BR') : '—',
      icon: <KpiLeadsIcon size={21} />,
      accent: 'cyan' as const,
    },
    {
      label: 'Taxa de Conversão',
      value: stats ? `${stats.conversionRate.toFixed(1)}%` : '—',
      icon: <KpiConversionIcon size={21} />,
      accent: 'gold' as const,
    },
    {
      label: 'Atividades Pendentes',
      value: stats ? stats.pendingActivities.toLocaleString('pt-BR') : '—',
      icon: <KpiPendingIcon size={21} />,
      accent: 'pink' as const,
    },
    {
      label: 'Fechados no Mês',
      value: stats ? stats.closedThisMonth.toLocaleString('pt-BR') : '—',
      icon: <KpiClosedIcon size={21} />,
      accent: 'iris' as const,
    },
  ];

  return (
    <div className="flex-1 overflow-y-auto bg-transparent flex flex-col items-center relative min-h-full font-sans p-4 md:p-8 space-y-6">
      <div className="w-full max-w-7xl space-y-6">
        {/* Cabeçalho de saudação */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="flex items-center gap-4">
            <CharacterAvatar character="vanguard" size="lg" state="idle" />
            <div>
              <div className="flex items-center gap-2 mb-1">
                <p className="text-[11px] font-mono font-bold uppercase tracking-widest text-brand-ink dark:text-brand">
                  {todayLabel}
                </p>
                {!isOnline && (
                  <Badge variant="warning" className="text-[10px]">
                    Modo Offline (Cache)
                  </Badge>
                )}
              </div>
              <h1 className="text-2xl font-black font-display tracking-tight text-ink">
                {greeting()}, {currentUser?.name?.split(' ')[0] || 'Usuário'}
              </h1>
              <p className="text-sm text-ink-2 mt-1">
                Resumo da operação Birth Hub 360° • Revenue Intelligence de hoje.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Button type="button" variant="default" onClick={() => navigate('/app/prospect')}>
              <NavProspectIcon size={17} /> Nova varredura
            </Button>
            <Button type="button" variant="outline" onClick={() => navigate('/app/crm')}>
              <NavPipelineIcon size={17} /> Abrir pipeline
            </Button>
          </div>
        </div>

        {/* Tiras de KPIs */}
        {statsError ? (
          <Card variant="panel" padding="default" className="border-red/40 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 text-sm text-ink-2">
              <AlertTriangle className="w-4 h-4 shrink-0 text-red" />
              Não foi possível carregar as métricas agora.
            </div>
            <Button type="button" variant="ghost" size="sm" onClick={() => refetchStats()}>
              <RotateCw className="w-3.5 h-3.5 mr-1.5" />
              Tentar novamente
            </Button>
          </Card>
        ) : statsLoading ? (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {kpis.map((kpi) => (
              <Card key={kpi.label} variant="panel" padding="default" className="space-y-3">
                <Skeleton className="h-9 w-9 rounded-xl" />
                <Skeleton className="h-6 w-20" />
                <Skeleton className="h-3 w-28" />
              </Card>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {kpis.map((kpi, idx) => (
              <motion.div
                key={kpi.label}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.04 }}
              >
                <Card
                  variant="panel"
                  padding="default"
                  className="bh-platform-card h-full hover:border-line-strong transition-all"
                  data-accent={kpi.accent}
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="p-2 rounded-xl bg-surface-2 border border-line text-brand-ink dark:text-brand">
                      {kpi.icon}
                    </div>
                  </div>
                  <p className="text-2xl font-black font-mono text-ink tabular-nums">{kpi.value}</p>
                  <p className="text-[11px] font-semibold text-ink-2 mt-1 uppercase tracking-wide">
                    {kpi.label}
                  </p>
                </Card>
              </motion.div>
            ))}
          </div>
        )}

        {/* Agenda de hoje */}
        <Card variant="panel" padding="lg" className="bh-platform-card space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-black font-display text-ink">Agenda de hoje</h3>
            <Button type="button" variant="ghost" size="sm" onClick={() => navigate('/app/activities')}>
              Ver agenda completa
            </Button>
          </div>

          {agendaLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <Skeleton className="h-16 rounded-xl" />
              <Skeleton className="h-16 rounded-xl" />
            </div>
          ) : agendaError ? (
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 text-sm text-ink-2">
                <AlertTriangle className="w-4 h-4 shrink-0 text-red" />
                Não foi possível carregar a agenda de hoje.
              </div>
              <Button type="button" variant="ghost" size="sm" onClick={() => refetchAgenda()}>
                <RotateCw className="w-3.5 h-3.5 mr-1.5" />
                Tentar novamente
              </Button>
            </div>
          ) : sortedAgenda.length === 0 ? (
            <EmptyState
              icon={<NavAgendaIcon size={24} />}
              title="Nenhum compromisso agendado para hoje"
              description="Acesse o pipeline ou a agenda para agendar o próximo follow-up comercial."
              actionLabel="Abrir agenda"
              onAction={() => navigate('/app/activities')}
            />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {sortedAgenda.map((a) => (
                <div
                  key={a.id}
                  className="flex items-start gap-3 p-3.5 rounded-[12px] bg-surface-2 border border-line"
                >
                  <div className="p-2 rounded-lg bg-surface border border-line text-ink shrink-0">
                    {TYPE_ICONS[a.type?.toLowerCase()] ?? <NavAgendaIcon size={17} />}
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-mono font-bold text-brand-ink dark:text-brand">
                      {a.time || '—'}
                    </p>
                    <p className="text-sm font-bold text-ink truncate">
                      {a.type}
                      {a.owner ? ` · ${a.owner}` : ''}
                    </p>
                    {a.observations && (
                      <p className="text-xs text-ink-2 mt-0.5 line-clamp-2">{a.observations}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </Card>

        <ClockCalendarWidget />

        <LiveStatsWidget />
      </div>
    </div>
  );
}
