import { Search, Bell, Sun, Moon, Menu } from 'lucide-react';
import { TabType, TAB_META } from './tabMeta';
import { useLiveClock } from '../../hooks/useLiveClock';
import { useAuth } from '../../contexts/AuthContext';
import { useTheme } from '../../contexts/ThemeContext';
import { OPEN_COMMAND_PALETTE_EVENT } from '../../lib/paletteIntent';
import { CharacterAvatar } from '../ui/CharacterAvatar';

interface AppTopbarProps {
  activeTab: TabType;
  /** Abre a Sidebar off-canvas em telas < lg. */
  onOpenMobileNav?: () => void;
}

export function AppTopbar({ activeTab, onOpenMobileNav }: AppTopbarProps) {
  const now = useLiveClock();
  const { currentUser } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const meta = TAB_META[activeTab] ?? TAB_META.dashboard;
  const Icon = meta.icon;

  const dateLabel = now.toLocaleDateString('pt-BR', {
    weekday: 'long',
    day: '2-digit',
    month: 'short',
  });
  const timeLabel = now.toLocaleTimeString('pt-BR', {
    hour: '2-digit',
    minute: '2-digit',
  });
  const userInitial = currentUser?.name?.charAt(0).toUpperCase() || 'U';

  return (
    <header className="sticky top-0 z-10 flex h-16 shrink-0 items-center gap-3 border-b border-line bg-surface/95 backdrop-blur-xl px-4 sm:px-6 transition-colors">
      <button
        type="button"
        onClick={onOpenMobileNav}
        className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg text-[var(--color-subtitle)] transition-colors hover:bg-surface-2 lg:hidden"
        aria-label="Abrir menu de navegação"
      >
        <Menu className="h-5 w-5" />
      </button>

      <div className="flex min-w-0 items-center gap-2.5">
        <CharacterAvatar
          character={meta.character}
          state="idle"
          size="xs"
          showHalo={false}
          className="hidden sm:inline-flex"
        />
        <Icon className="h-[18px] w-[18px] shrink-0 text-brand sm:hidden" />
        <h1 className="truncate text-sm font-bold font-display uppercase tracking-wide text-[var(--color-title)]">
          {meta.label}
        </h1>
        <span className="hidden xl:inline-flex items-center px-2 py-0.5 rounded-md text-[10px] font-mono font-semibold uppercase tracking-wider bg-brand/15 text-[var(--color-subtitle)] border border-line">
          {meta.pillar}
        </span>
      </div>

      <button
        type="button"
        onClick={() => window.dispatchEvent(new Event(OPEN_COMMAND_PALETTE_EVENT))}
        className="ml-2 hidden max-w-sm flex-1 items-center gap-2 rounded-xl border border-line bg-surface-2 px-3 py-2 text-[var(--color-subtitle)] transition-colors hover:border-brand hover:text-[var(--color-title)] lg:flex cursor-pointer"
      >
        <Search className="h-4 w-4 shrink-0 text-brand" />
        <span className="text-sm">Buscar empresa, decisor ou comando…</span>
        <kbd className="ml-auto rounded-md border border-line bg-surface px-1.5 py-0.5 text-[10px] font-mono font-semibold text-[var(--color-title)]">
          ⌘K
        </kbd>
      </button>

      <div className="ml-auto flex items-center gap-1.5 sm:gap-3">
        <div className="hidden text-right leading-tight sm:block">
          <p className="text-[11px] font-medium capitalize text-[var(--color-subtitle)]">{dateLabel}</p>
          <p className="text-sm font-mono font-bold text-[var(--color-title)] tabular-nums">{timeLabel}</p>
        </div>

        <button
          type="button"
          onClick={toggleTheme}
          className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg text-[var(--color-title)] transition-colors hover:bg-surface-2"
          aria-label="Alternar tema"
          title={`Mudar para modo ${theme === 'dark' ? 'claro' : 'escuro'}`}
        >
          {theme === 'dark' ? (
            <Sun className="h-5 w-5 text-[#E9C46A]" />
          ) : (
            <Moon className="h-5 w-5 text-[#1B7A6E]" />
          )}
        </button>

        <button
          type="button"
          className="relative flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg text-[var(--color-subtitle)] transition-colors hover:bg-surface-2"
          aria-label="Notificações"
        >
          <Bell className="h-5 w-5" />
          <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-[#E76F51]" />
        </button>

        <div
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#E76F51] text-sm font-mono font-bold text-[#FEF8E8] shadow-card"
          title={currentUser?.name || 'Usuário'}
        >
          {userInitial}
        </div>
      </div>
    </header>
  );
}
