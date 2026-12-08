/**
 * LiveStatsWidget.tsx
 * Real-time platform stats from the PostgreSQL backend.
 * Shown on the home screen between the Clock and the 2 main cards.
 */

import { useCallback, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Loader2, RotateCw } from 'lucide-react';
import {
  NavCompaniesIcon,
  NavDecisionMakersIcon,
  NavAnalyticsIcon,
  NavAgendaIcon,
  LiveConnectedIcon,
  LiveOfflineIcon,
} from '../icons/PremiumIcons';
import { analyticsDB } from '../../lib/db';
import { Badge } from './Badge';
import { WindowCard } from './WindowCard';

interface Stats {
  totalCompanies: number;
  totalContacts: number;
  totalLeads: number;
  totalActivities: number;
  pendingActivities: number;
  overdueActivities: number;
  closedThisMonth: number;
  lostThisMonth: number;
  pipelineValue: number | null;
  conversionRate: number;
  averageScore: number | null;
}

export function LiveStatsWidget() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);
  const [connected, setConnected] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const data = await analyticsDB.overview();
      setStats(data);
      setConnected(true);
    } catch {
      setStats({
        totalCompanies: 0,
        totalContacts: 0,
        totalLeads: 0,
        totalActivities: 0,
        pendingActivities: 0,
        overdueActivities: 0,
        closedThisMonth: 0,
        lostThisMonth: 0,
        pipelineValue: null,
        conversionRate: 0,
        averageScore: null,
      });
      setConnected(false);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
    const interval = setInterval(load, 60_000);
    return () => clearInterval(interval);
  }, [load]);

  const statCards = [
    {
      label: 'Empresas',
      value: stats?.totalCompanies ?? 0,
      icon: <NavCompaniesIcon size={21} className="text-[#2A9D8F]" />,
      color: 'text-[var(--color-title)]',
    },
    {
      label: 'Contatos',
      value: stats?.totalContacts ?? 0,
      icon: <NavDecisionMakersIcon size={21} className="text-[var(--color-title)]" />,
      color: 'text-[var(--color-title)]',
    },
    {
      label: 'Leads Ativos',
      value: stats?.totalLeads ?? 0,
      icon: <NavAnalyticsIcon size={21} className="text-[var(--color-subtitle)]" />,
      color: 'text-[var(--color-title)]',
    },
    {
      label: 'Atividades',
      value: stats?.totalActivities ?? 0,
      icon: <NavAgendaIcon size={21} className="text-[#E76F51]" />,
      color: 'text-[var(--color-title)]',
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
      className="w-full"
    >
      <WindowCard fluid contentClassName="px-6 pb-6 pt-2 font-sans">
        {/* Header Row */}
        <div className="flex items-center justify-between mb-5 flex-wrap gap-3">
          <div>
            <h3 className="text-sm font-black font-display text-[var(--color-title)]">Visão Geral da Plataforma</h3>
            <p data-subtitle="true" className="text-[11px] text-[var(--color-subtitle)] font-medium">Dados em tempo real do banco de dados PostgreSQL</p>
          </div>

          {/* Database Connection Badge */}
          <div className="flex items-center gap-2">
            <Badge
              variant={connected ? 'success' : 'warning'}
              className={`flex items-center gap-2 px-3.5 py-1.5 ${
                connected
                  ? 'bg-[#2A9D8F]/15 text-[var(--color-title)] border-[#2A9D8F]/45'
                  : 'bg-[#E76F51]/15 text-[var(--color-subtitle)] border-[#E76F51]/45'
              }`}
            >
              {loading ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : connected ? (
                <LiveConnectedIcon size={15} />
              ) : (
                <LiveOfflineIcon size={15} />
              )}
              <span>{loading ? 'Conectando...' : connected ? 'PostgreSQL Conectado' : 'Modo Offline'}</span>
            </Badge>
            {!loading && !connected && (
              <button
                type="button"
                onClick={load}
                title="Tentar reconectar"
                aria-label="Tentar reconectar ao banco de dados"
                className="p-1.5 rounded-lg bg-surface-2 border border-line hover:border-brand text-[var(--color-subtitle)] hover:text-[var(--color-title)] transition-all cursor-pointer"
              >
                <RotateCw className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {statCards.map((s, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 * idx }}
            >
              <WindowCard fluid className="!bg-surface-2" contentClassName="px-4 pb-4 pt-1 flex items-center gap-3">
                <div className="p-2 rounded-lg bg-surface border border-line shadow-sm shrink-0">
                  {s.icon}
                </div>
                <div>
                  <p className={`text-xl font-black font-mono tabular-nums ${s.color}`}>
                    {loading ? '—' : s.value.toLocaleString('pt-BR')}
                  </p>
                  <p data-subtitle="true" className="text-[11px] text-[var(--color-subtitle)] font-semibold">{s.label}</p>
                </div>
              </WindowCard>
            </motion.div>
          ))}
        </div>

        {/* Pipeline Metrics Row */}
        {stats && !loading && (
          <div className="mt-4 pt-4 border-t border-line grid grid-cols-3 gap-4">
            <div className="text-center">
              <p data-subtitle="true" className="text-xs text-[var(--color-subtitle)] font-medium">Fechados este Mês</p>
              <p className="text-lg font-black font-mono tabular-nums text-brand">{stats.closedThisMonth}</p>
            </div>
            <div className="text-center">
              <p data-subtitle="true" className="text-xs text-[var(--color-subtitle)] font-medium">Valor no Pipeline</p>
              <p className="text-lg font-black font-mono tabular-nums text-[var(--color-title)]">
                {stats.pipelineValue != null && stats.pipelineValue > 0
                  ? `R$ ${(stats.pipelineValue / 1000).toFixed(0)}k`
                  : 'R$ —'}
              </p>
            </div>
            <div className="text-center">
              <p data-subtitle="true" className="text-xs text-[var(--color-subtitle)] font-medium">Taxa de Conversão</p>
              <p className="text-lg font-black font-mono tabular-nums text-[#E76F51]">
                {stats.conversionRate > 0 ? `${stats.conversionRate.toFixed(1)}%` : '—'}
              </p>
            </div>
          </div>
        )}
      </WindowCard>
    </motion.div>
  );
}
