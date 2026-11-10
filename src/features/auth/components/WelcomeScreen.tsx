import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, Volume2, VolumeX, ShieldCheck, Cpu, Activity, Layers } from 'lucide-react';
import { Logo } from '../../../components/Logo';
import { CharacterAvatar } from '../../../components/ui/CharacterAvatar';
import { listCharacters } from '../../../lib/characters';

interface WelcomeScreenProps {
  onSelectModule?: (module: 'crm') => void;
}

export const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onSelectModule }) => {
  const navigate = useNavigate();
  const [isHovering, setIsHovering] = useState(false);
  const [audioEnabled, setAudioEnabled] = useState(true);
  const [hasGreeted, setHasGreeted] = useState(false);
  const characters = listCharacters();

  const playTechChime = () => {
    try {
      const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioContext) return;
      const ctx = new AudioContext();
      const now = ctx.currentTime;

      const osc1 = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      const gain = ctx.createGain();

      osc1.type = 'sine';
      osc2.type = 'triangle';

      osc1.frequency.setValueAtTime(220, now);
      osc1.frequency.exponentialRampToValueAtTime(528, now + 0.6);

      osc2.frequency.setValueAtTime(330, now);
      osc2.frequency.exponentialRampToValueAtTime(660, now + 0.8);

      gain.gain.setValueAtTime(0.01, now);
      gain.gain.linearRampToValueAtTime(0.12, now + 0.2);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 1.5);

      osc1.connect(gain);
      osc2.connect(gain);
      gain.connect(ctx.destination);

      osc1.start(now);
      osc2.start(now);
      osc1.stop(now + 1.5);
      osc2.stop(now + 1.5);
    } catch {
      /* ignore audio context errors */
    }
  };

  const speakWelcome = () => {
    if (!audioEnabled || hasGreeted || !('speechSynthesis' in window)) return;
    setHasGreeted(true);
    playTechChime();

    setTimeout(() => {
      window.speechSynthesis.cancel();
      const msg = new SpeechSynthesisUtterance(
        'Bem-vindo ao Birth Hub 360. Sistema Operacional de Revenue Intelligence inicializado.'
      );
      msg.lang = 'pt-BR';
      msg.rate = 1.05;
      msg.pitch = 0.98;
      window.speechSynthesis.speak(msg);
    }, 500);
  };

  useEffect(() => {
    const handleFirstInteraction = () => {
      speakWelcome();
      window.removeEventListener('click', handleFirstInteraction);
    };
    window.addEventListener('click', handleFirstInteraction);
    return () => window.removeEventListener('click', handleFirstInteraction);
  }, [audioEnabled, hasGreeted]);

  const handleEnterSystem = () => {
    if (audioEnabled) {
      playTechChime();
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        const msg = new SpeechSynthesisUtterance('Acesso autorizado. Iniciando operação comercial Birth Hub 360.');
        msg.lang = 'pt-BR';
        msg.rate = 1.1;
        window.speechSynthesis.speak(msg);
      }
    }
    setTimeout(() => {
      if (onSelectModule) onSelectModule('crm');
      else navigate('/app');
    }, 350);
  };

  return (
    <div className="min-h-screen bg-[#0D0D0D] text-[#F8F9FF] flex flex-col justify-between relative overflow-hidden font-sans selection:bg-[#00D4FF]/30 selection:text-[#F8F9FF]">
      {/* Ambient Orbital Glow & Grid */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[820px] h-[820px] rounded-full blur-[160px] transition-all duration-1000"
          style={{
            background:
              'radial-gradient(circle, rgba(0,212,255,0.22) 0%, rgba(255,45,155,0.14) 45%, rgba(255,193,7,0.08) 70%, transparent 100%)',
            transform: `translate(-50%, -50%) scale(${isHovering ? 1.12 : 1})`,
          }}
        />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_75%_65%_at_50%_50%,#000_65%,transparent_100%)]" />
      </div>

      {/* Top Navigation Bar */}
      <header className="relative z-20 flex items-center justify-between px-6 sm:px-10 py-5 border-b border-white/10 bg-[#0D0D0D]/80 backdrop-blur-xl">
        <Logo size={42} showText subtitle="Sistema Operacional de Revenue Intelligence" />

        <div className="flex items-center gap-3">
          <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#14141A] border border-white/10 text-[11px] font-mono text-[#9EADC8]">
            <span className="w-2 h-2 rounded-full bg-[#22C55E] animate-pulse" />
            <span>REVENUE OS · V4 CANÔNICO</span>
          </div>

          <button
            onClick={(e) => {
              e.stopPropagation();
              setAudioEnabled(!audioEnabled);
              if (audioEnabled && 'speechSynthesis' in window) {
                window.speechSynthesis.cancel();
              }
            }}
            className="flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#14141A] hover:bg-[#1C1C24] border border-white/10 text-xs font-mono text-[#9EADC8] hover:text-[#F8F9FF] transition-all cursor-pointer"
            title={audioEnabled ? 'Desativar imersão sonora' : 'Ativar imersão sonora'}
          >
            {audioEnabled ? (
              <>
                <Volume2 className="w-4 h-4 text-[#00D4FF] animate-pulse" />
                <span className="hidden sm:inline">Áudio Ativo</span>
              </>
            ) : (
              <>
                <VolumeX className="w-4 h-4 text-[#A1A1B5]" />
                <span className="hidden sm:inline">Mudo</span>
              </>
            )}
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 max-w-6xl mx-auto px-6 py-10 flex flex-col items-center text-center flex-1 justify-center">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mb-6 relative group cursor-pointer"
          onClick={handleEnterSystem}
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#14141A]/90 border border-[#00D4FF]/30 text-[#00D4FF] text-xs font-mono font-semibold uppercase tracking-[0.18em] mb-6 shadow-[0_0_24px_rgba(0,212,255,0.2)]">
            <Sparkles className="w-3.5 h-3.5 text-[#FFC107]" />
            <span>Birth Hub 360° · Ecossistema Comercial Autônomo</span>
          </div>

          <div className="flex justify-center mb-4">
            <Logo size={108} showText={false} />
          </div>
        </motion.div>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="space-y-5 max-w-4xl"
        >
          <h1 className="text-4xl sm:text-6xl font-extrabold font-display tracking-tight leading-[1.08] text-[#00D4FF]">
            BIRTH HUB <span className="text-[#FFC107]">360°</span>
            <span className="block text-2xl sm:text-4xl mt-2 font-bold bg-gradient-to-r from-[#00D4FF] via-[#FF2D9B] to-[#FFC107] bg-clip-text text-transparent">
              Sistema Operacional de Revenue Intelligence
            </span>
          </h1>

          <p className="text-base sm:text-lg text-[#9EADC8] font-normal max-w-2xl mx-auto leading-relaxed">
            Orquestração completa de CRM, prospecção B2B, cadências multicanal, forecast preditivo,
            roleplay por voz e automações governadas por <strong className="text-[#F8F9FF]">9 agentes sintéticos oficiais</strong>.
          </p>
        </motion.div>

        {/* Primary CTA */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 flex flex-col sm:flex-row items-center gap-4"
        >
          <button
            onClick={handleEnterSystem}
            onMouseEnter={() => setIsHovering(true)}
            onMouseLeave={() => setIsHovering(false)}
            className="group relative inline-flex items-center gap-3 px-9 py-4 rounded-2xl font-display font-bold text-base tracking-wide overflow-hidden transition-all duration-300 hover:scale-[1.03] active:scale-[0.98] text-[#0D0D0D] bg-gradient-to-r from-[#00D4FF] via-[#FF2D9B] to-[#FFC107] shadow-[0_12px_36px_-8px_rgba(0,212,255,0.5)] cursor-pointer"
          >
            <span className="relative z-10 text-[#0D0D0D] font-extrabold">Iniciar Operação 360°</span>
            <ArrowRight className="w-5 h-5 relative z-10 text-[#0D0D0D] transition-transform duration-300 group-hover:translate-x-1.5" />
          </button>
        </motion.div>

        {/* 9 Official Synthetic Agents Showcase */}
        <motion.div
          initial={{ y: 24, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="mt-12 w-full"
        >
          <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#9EADC8] mb-4">
            Esquadrão Oficial de Agentes Sintéticos · 8 Pilares + Governança
          </div>
          <div className="grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-9 gap-3">
            {characters.map((char) => (
              <div
                key={char.id}
                onClick={handleEnterSystem}
                className="group flex flex-col items-center p-3 rounded-2xl bg-[#14141A]/90 border border-white/10 hover:border-[#00D4FF]/50 transition-all cursor-pointer hover:-translate-y-1"
              >
                <CharacterAvatar character={char.id} state="idle" size="md" showStatusDot />
                <span
                  className="mt-2 text-xs font-display font-bold"
                  style={{ color: char.palette.heading }}
                >
                  {char.name}
                </span>
                <span className="text-[10px] font-mono text-[#9EADC8] line-clamp-1 mt-0.5">
                  {char.role}
                </span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Platform Capabilities Strip */}
        <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-3 w-full max-w-4xl">
          {[
            { icon: Layers, label: 'CRM & Pipeline', value: 'Orbit · 360°' },
            { icon: Cpu, label: 'Enxame Cognitivo', value: 'Core · IA Multi-Agente' },
            { icon: Activity, label: 'Forecast & Metas', value: 'Oracle & Vanguard' },
            { icon: ShieldCheck, label: 'Governança & RLS', value: 'Sudo · Multi-Tenant' },
          ].map((item) => (
            <div
              key={item.label}
              className="flex items-center gap-3 px-4 py-3 rounded-xl bg-[#14141A]/80 border border-white/8 text-left"
            >
              <item.icon className="w-4 h-4 text-[#00D4FF] shrink-0" />
              <div className="min-w-0">
                <div className="text-[10px] font-mono uppercase tracking-wider text-[#9EADC8] truncate">
                  {item.label}
                </div>
                <div className="text-xs font-mono font-semibold text-[#F8F9FF] truncate">
                  {item.value}
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* Footer Status */}
      <footer className="relative z-10 py-4 px-6 border-t border-white/8 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] font-mono text-[#9EADC8] bg-[#0D0D0D]/80">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#22C55E] animate-pulse" />
          <span>BIRTH HUB 360° · SISTEMA OPERACIONAL DE REVENUE INTELLIGENCE ONLINE</span>
        </div>
        <div>ARQUITETURA CANÔNICA V4 · LIGHT & DARK MODE</div>
      </footer>
    </div>
  );
};
