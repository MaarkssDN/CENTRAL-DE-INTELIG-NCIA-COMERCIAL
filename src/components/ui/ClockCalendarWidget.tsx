import { useState, useEffect, useMemo } from 'react';
import { AlertTriangle } from 'lucide-react';
import {
  ChronometerIcon,
  NavCalendarIcon,
  ActTaskIcon,
  NavAiHubIcon,
} from '../icons/PremiumIcons';
import { useActivities } from '../../hooks/useDatabase';
import { WindowCard } from './WindowCard';

export function ClockCalendarWidget() {
  const [time, setTime] = useState<Date>(new Date());
  const [selectedDate, setSelectedDate] = useState<number>(new Date().getDate());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const hours = time.getHours().toString().padStart(2, '0');
  const minutes = time.getMinutes().toString().padStart(2, '0');
  const seconds = time.getSeconds().toString().padStart(2, '0');
  const dayName = time.toLocaleDateString('pt-BR', { weekday: 'long' });
  const fullDate = time.toLocaleDateString('pt-BR', { day: '2-digit', month: 'long', year: 'numeric' });
  const currentMonthName = time.toLocaleDateString('pt-BR', { month: 'long' });

  const monthStart = useMemo(() => new Date(time.getFullYear(), time.getMonth(), 1).toISOString().split('T')[0], [time]);
  const monthEnd = useMemo(() => new Date(time.getFullYear(), time.getMonth() + 1, 1).toISOString().split('T')[0], [time]);
  const { activities, loading: eventsLoading, error: eventsError, refetch: refetchEvents } = useActivities({ from: monthStart, to: monthEnd, limit: 200 });

  const scheduledEvents = useMemo(() => activities
    .filter((a) => !!a.date)
    .map((a) => ({
      day: new Date(a.date).getDate(),
      title: a.observations?.trim() || `${a.type} — ${a.owner}`,
      time: a.time || '—',
      badge: a.status,
    })), [activities]);

  return (
    <WindowCard fluid contentClassName="px-6 pb-6 pt-2 font-sans relative">
      {/* Header */}
      <div className="flex items-center gap-3 pb-4 border-b border-line mb-4">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#2A9D8F] to-[#E76F51] flex items-center justify-center text-[#FEF8E8] shadow-card">
          <ChronometerIcon size={21} />
        </div>
        <p data-subtitle="true" className="text-xs text-[var(--color-subtitle)] capitalize font-semibold">{dayName}, {fullDate}</p>
      </div>

      {/* Relógio Ao Vivo */}
      <div className="p-6 rounded-[8px] bg-surface-2 border border-line relative overflow-hidden text-center sm:text-left">
        <span className="text-[10px] font-extrabold uppercase tracking-widest text-[var(--color-subtitle)] mb-1 flex items-center justify-center sm:justify-start gap-1.5">
          <NavAiHubIcon size={14} className="text-[var(--color-title)]" /> Fuso Horário Oficial (Horário de Brasília)
        </span>
        <div className="flex items-baseline justify-center sm:justify-start gap-1 font-mono tabular-nums">
          <span className="text-5xl font-black text-[var(--color-title)] tracking-tight">{hours}:{minutes}</span>
          <span className="text-xl font-bold text-[#E76F51]">:{seconds}</span>
        </div>
      </div>

      {/* Calendário Mensal Compacto */}
      <div className="mt-6 space-y-3">
        <div className="flex items-center justify-between text-xs font-bold capitalize">
          <h4 className="flex items-center gap-1.5 text-sm font-black text-[var(--color-title)]">
            <NavCalendarIcon size={18} className="text-brand" /> {currentMonthName} {time.getFullYear()}
          </h4>
          <span className="text-[10px] text-[var(--color-subtitle)] bg-surface-2 px-2 py-0.5 rounded border border-line">
            Clique num dia para ver detalhes
          </span>
        </div>

        <div className="grid grid-cols-7 gap-1.5 text-center text-xs font-bold">
          {['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'].map((d) => (
            <div key={d} className="py-1 text-[var(--color-subtitle)] text-[10px] uppercase tracking-wider">{d}</div>
          ))}

          {Array.from({ length: new Date(time.getFullYear(), time.getMonth() + 1, 0).getDate() }, (_, i) => i + 1).map((day) => {
            const hasEvent = scheduledEvents.some((e) => e.day === day);
            const isToday = day === time.getDate();
            const isSelected = day === selectedDate;

            return (
              <button
                key={day}
                type="button"
                onClick={() => setSelectedDate(day)}
                aria-label={`Ver compromissos do dia ${day}`}
                aria-pressed={isSelected}
                className={`py-2 rounded-lg transition-all relative flex flex-col items-center justify-center cursor-pointer tabular-nums ${
                  isToday
                    ? 'bg-gradient-to-br from-[#2A9D8F] to-[#E76F51] text-[#FEF8E8] font-black shadow-lg'
                    : isSelected
                    ? 'bg-surface border-2 border-brand text-[var(--color-title)] font-bold'
                    : 'bg-surface-2 hover:bg-brand/20 text-ink'
                }`}
              >
                <span>{day}</span>
                {hasEvent && (
                  <span className="w-1.5 h-1.5 rounded-full absolute bottom-1 bg-[#E76F51]" />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Compromissos do Dia Selecionado */}
      <div className="mt-5 space-y-3">
        <h4 className="font-bold text-[var(--color-title)] text-xs uppercase tracking-wider flex items-center gap-2">
          <ActTaskIcon size={16} className="text-brand" /> Compromissos do Dia {selectedDate}
        </h4>
        {eventsError ? (
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs text-[var(--color-subtitle)]">
              <AlertTriangle className="w-3.5 h-3.5 shrink-0 text-[#E76F51]" /> Não foi possível carregar a agenda do mês.
            </div>
            <button onClick={() => refetchEvents()} className="text-[10px] font-bold text-[var(--color-title)] hover:underline cursor-pointer shrink-0">
              Tentar novamente
            </button>
          </div>
        ) : eventsLoading ? (
          <p data-subtitle="true" className="text-xs text-[var(--color-subtitle)]">Carregando agenda...</p>
        ) : scheduledEvents.filter((e) => e.day === selectedDate).length === 0 ? (
          <p data-subtitle="true" className="text-xs text-[var(--color-subtitle)] italic">Nenhum evento registrado para este dia.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
            {scheduledEvents.filter((e) => e.day === selectedDate).map((evt, idx) => (
              <div key={idx} className="p-3.5 rounded-[8px] bg-surface-2 border border-line space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="font-extrabold text-brand">{evt.time}</span>
                  <span className="text-[9px] px-2 py-0.5 rounded font-bold border bg-surface text-[var(--color-title)] border-line">
                    {evt.badge}
                  </span>
                </div>
                <p className="font-bold text-[var(--color-title)] leading-tight">{evt.title}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </WindowCard>
  );
}
