import { ReactNode, useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { AppTopbar } from './AppTopbar';
import { TabType } from './tabMeta';
import { Toaster } from '../ui/Toaster';
import { AtlasChatbotTrigger } from '../ui/AtlasChatbotTrigger';
import { VoiceCommandWidget } from '../ui/VoiceCommandWidget';
import { CommandPalette } from '../ui/CommandPalette';
import { motion } from 'framer-motion';
import { useNavigationBusBridge } from '../../hooks/useNavigationBusBridge';

interface MainLayoutProps {
  children: ReactNode;
}

export function MainLayout({ children }: MainLayoutProps) {
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const location = useLocation();
  useNavigationBusBridge();

  const activeTab = (location.pathname.split('/')[2] as TabType) || 'dashboard';

  useEffect(() => {
    setMobileNavOpen(false);
  }, [activeTab]);

  useEffect(() => {
    if (!mobileNavOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileNavOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileNavOpen]);

  return (
    <div className="h-screen w-full flex flex-col bg-bg text-ink font-sans overflow-hidden relative transition-colors duration-500">
      {/* Ambient Background Glow — Birth Hub 360° Neon Cyan & Pink */}
      <div className="absolute inset-0 flex z-0 overflow-hidden pointer-events-none bg-bg">
        <div className="absolute -top-32 -right-32 w-[560px] h-[560px] rounded-full blur-[120px] opacity-30 bg-[#00D4FF]/15" />
        <div className="absolute bottom-0 left-0 w-[420px] h-[420px] rounded-full blur-[110px] opacity-25 bg-[#FF2D9B]/10" />
      </div>

      <div className="relative z-10 flex h-full w-full">
        <Sidebar
          activeTab={activeTab}
          mobileOpen={mobileNavOpen}
          onCloseMobile={() => setMobileNavOpen(false)}
        />
        {mobileNavOpen && (
          <div
            className="fixed inset-0 z-30 bg-ink/50 backdrop-blur-sm lg:hidden"
            onClick={() => setMobileNavOpen(false)}
            aria-hidden="true"
          />
        )}
        <div className="flex-1 flex flex-col h-full overflow-hidden relative">
          <AppTopbar activeTab={activeTab} onOpenMobileNav={() => setMobileNavOpen(true)} />
          <main className="flex-1 flex flex-col min-h-0 overflow-hidden relative bg-transparent">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="flex-1 flex flex-col min-h-0 overflow-hidden"
            >
              {children}
            </motion.div>
          </main>
          <Toaster />
          <VoiceCommandWidget />
          <AtlasChatbotTrigger />
          <CommandPalette />
        </div>
      </div>
    </div>
  );
}
