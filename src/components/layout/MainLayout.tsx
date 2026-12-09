import type { CSSProperties, ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { useNavigationBusBridge } from '../../hooks/useNavigationBusBridge';
import { SkipLink } from '../a11y/index';
import { AtlasChatbotTrigger } from '../ui/AtlasChatbotTrigger';
import { CommandPalette } from '../ui/CommandPalette';
import { DataFlowLines } from '../ui/DataFlowLines';
import { Toaster } from '../ui/Toaster';
import { VoiceCommandWidget } from '../ui/VoiceCommandWidget';
import { AppTopbar } from './AppTopbar';
import { useNavigationState } from './hooks/useNavigationState';
import { MobileNavDrawer } from './MobileNavDrawer';
import { getActiveModuleId } from './moduleRegistry';
import { getModuleTheme } from './moduleThemes';
import { OfflineBanner } from './OfflineBanner';
import { PageTransition } from './PageTransition';
import { deriveActiveTabFromPath } from './settingsPillarNav';
import { Sidebar } from './Sidebar';
import type { TabType } from './tabMeta';

interface MainLayoutProps {
  children: ReactNode;
  activeTab?: string;
}

export function MainLayout({ children, activeTab: activeTabProp }: MainLayoutProps) {
  const { mobileNavOpen, toggleMobileNav, closeMobileNav } = useNavigationState();
  useNavigationBusBridge();

  const { pathname } = useLocation();
  const activeTab = activeTabProp ?? deriveActiveTabFromPath(pathname);
  const activeModuleId = getActiveModuleId(pathname);
  const activeModuleTheme = getModuleTheme(activeModuleId);

  const domainAccent =
    /forecast|revenue|dashboard|analytics|pipeline|performance|metas|predictability/.test(activeTab)
      ? 'gold'
      : /copiloto|ai-suite|aisuite|agent|ai-hub|intelligence/.test(activeTab)
        ? 'iris'
        : /prospect|market-intelligence|commercial_intelligence/.test(activeTab)
          ? 'cyan'
          : /automation|cadence/.test(activeTab)
            ? 'iris'
            : /voice|call|engagement/.test(activeTab)
              ? 'pink'
              : 'blue';

  return (
    <div className="relative flex flex-col h-screen h-[100dvh] w-full overflow-hidden bg-bg font-sans text-ink antialiased selection:bg-brand selection:text-on-brand">
      <SkipLink />
      <OfflineBanner />

      <div className="relative flex flex-1 min-h-0 w-full overflow-hidden">
        <Sidebar activeTab={activeTab as TabType} />

        <MobileNavDrawer
          isOpen={mobileNavOpen}
          onClose={closeMobileNav}
          activeTab={activeTab as TabType}
        />

        <div className="flex flex-1 flex-col min-w-0 h-full overflow-hidden">
          <AppTopbar onOpenMobileNav={toggleMobileNav} activeTab={activeTab as TabType} />

          <main
            id="main-content"
            tabIndex={-1}
            className="relative flex-1 flex flex-col min-h-0 overflow-y-auto outline-none"
            data-module={activeModuleId}
            data-accent={domainAccent}
            data-page-accent={domainAccent}
            style={
              {
                '--page-accent': `var(--color-heading-${domainAccent})`,
                '--module-primary': activeModuleTheme.primaryColor,
                '--module-accent': activeModuleTheme.accentColor,
                '--module-gradient': activeModuleTheme.gradient,
                '--module-glow': activeModuleTheme.hoverGlow,
              } as CSSProperties
            }
          >
            <DataFlowLines />
            <PageTransition id={pathname}>{children}</PageTransition>
          </main>
        </div>
      </div>

      <VoiceCommandWidget />
      <AtlasChatbotTrigger />
      <CommandPalette />
      <Toaster />
    </div>
  );
}
