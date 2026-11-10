import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { useTheme } from '../../../contexts/ThemeContext';
import { formatMonthLabel, type MonthlyPoint } from '../analytics.api';

interface GlowChartProps {
  /** Série mensal real (criados/ganhos/perdidos) vinda de /api/analytics/dashboard. */
  data: MonthlyPoint[];
}

export function GlowChart({ data }: GlowChartProps) {
  const { theme } = useTheme();

  const strokeColor = theme === 'light' ? '#0284C7' : '#00D4FF';
  const fillColor = theme === 'light' ? '#0284C7' : '#00D4FF';
  const chartData = data.map((point) => ({ ...point, name: formatMonthLabel(point.month) }));

  return (
    <div className="w-full h-72 bg-surface border border-line rounded-2xl p-6 relative group overflow-hidden shadow-2xl">
      {/* Background Glow Effect */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] rounded-full blur-[80px] opacity-20 transition-all duration-1000 bg-[#00D4FF] group-hover:opacity-40" />

      <div className="relative z-10 w-full h-full">
        <div className="mb-4">
          <h3 className="text-lg font-bold font-display text-[var(--color-heading-cyan)]">Leads Ganhos por Mês</h3>
          <p className="text-sm text-ink-2">Evolução real dos últimos {chartData.length} meses.</p>
        </div>

        <div className="w-full h-[80%]">
          {chartData.length === 0 ? (
            <div className="h-full flex items-center justify-center text-sm text-ink-2">Sem dados suficientes ainda.</div>
          ) : (
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorGlow" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={fillColor} stopOpacity={0.8}/>
                    <stop offset="95%" stopColor={fillColor} stopOpacity={0}/>
                  </linearGradient>
                  <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
                    <feGaussianBlur stdDeviation="5" result="blur" />
                    <feComposite in="SourceGraphic" in2="blur" operator="over" />
                  </filter>
                </defs>
                <XAxis dataKey="name" stroke={theme === 'light' ? '#64748b' : '#475569'} fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke={theme === 'light' ? '#64748b' : '#475569'} fontSize={12} tickLine={false} axisLine={false} allowDecimals={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: theme === 'light' ? 'rgba(255,255,255,0.92)' : 'rgba(20,20,26,0.92)',
                    backdropFilter: 'blur(10px)',
                    borderRadius: '12px',
                    border: '1px solid rgba(0,212,255,0.2)'
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="won"
                  name="Ganhos"
                  stroke={strokeColor}
                  strokeWidth={4}
                  fillOpacity={1}
                  fill="url(#colorGlow)"
                  filter="url(#glow)"
                  animationDuration={2000}
                  animationEasing="ease-in-out"
                />
              </AreaChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>
    </div>
  );
}
