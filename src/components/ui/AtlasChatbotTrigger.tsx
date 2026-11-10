import { lazy, Suspense, useEffect, useState } from 'react';
import { Sparkles } from 'lucide-react';
import { useBrand } from '../../contexts/BrandContext';
import { useBrandAccent } from '../../hooks/useBrandAccent';
import { OPEN_AI_CHAT_EVENT } from '../../lib/paletteIntent';
import { CharacterAvatar } from './CharacterAvatar';

const FloatingChatbook = lazy(() =>
  import('../../features/chatbook/components/FloatingChatbook').then((module) => ({
    default: module.FloatingChatbook,
  }))
);

export function AtlasChatbotTrigger() {
  const [isOpen, setIsOpen] = useState(false);
  const { brandInfo } = useBrand();
  const accent = useBrandAccent();

  useEffect(() => {
    const handleOpen = () => setIsOpen(true);
    window.addEventListener(OPEN_AI_CHAT_EVENT, handleOpen);
    return () => window.removeEventListener(OPEN_AI_CHAT_EVENT, handleOpen);
  }, []);

  return (
    <>
      <div className="fixed bottom-6 right-6 z-[900]">
        <button
          onClick={() => setIsOpen(true)}
          aria-label={`Abrir copiloto comercial da ${brandInfo.name}`}
          className={`group relative flex items-center justify-center w-14 h-14 rounded-2xl bg-surface-2 text-ink ${accent.glow} hover:scale-105 active:scale-95 transition-all duration-300 border border-brand/40 cursor-pointer`}
        >
          <CharacterAvatar character="core" state="idle" size="md" showHalo={false} />

          <span className="absolute -top-1 -right-1 flex h-4 w-4">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-success opacity-75" />
            <span className="relative inline-flex rounded-full h-4 w-4 bg-success border-2 border-slate-950" />
          </span>

          <div className="absolute right-16 top-1/2 -translate-y-1/2 px-3 py-1.5 rounded-xl bg-surface text-ink text-xs font-bold whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-xl border border-line flex items-center gap-1.5">
            <Sparkles className={`w-3.5 h-3.5 ${accent.text} animate-pulse`} />
            <span>Core · {brandInfo.name} Copilot</span>
          </div>
        </button>
      </div>

      {isOpen && (
        <Suspense fallback={null}>
          <FloatingChatbook isOpen={isOpen} onClose={() => setIsOpen(false)} />
        </Suspense>
      )}
    </>
  );
}
