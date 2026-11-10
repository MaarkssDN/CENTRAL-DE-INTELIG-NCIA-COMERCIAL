import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '../../../components/ui/Button';
import { useTheme } from '../../../contexts/ThemeContext';
import { SoundFX } from '../../../lib/soundEffects';
import { ChevronRight, X } from 'lucide-react';
import { CharacterAvatar } from '../../../components/ui/CharacterAvatar';
import type { CharacterId } from '../../../lib/characters';

type TourStep = {
  id: number;
  character: CharacterId;
  title: string;
  message: string;
  position: 'center' | 'top-right' | 'bottom-center' | 'left-center';
};

const steps: TourStep[] = [
  {
    id: 1,
    character: 'core',
    title: 'Core · Mente Principal IA',
    message:
      'Olá! Bem-vindo ao Birth Hub 360° — Sistema Operacional de Revenue Intelligence. Eu sou o Core, orquestrador cognitivo da plataforma.',
    position: 'center',
  },
  {
    id: 2,
    character: 'orbit',
    title: 'Orbit & Nexus · CRM & Prospecção',
    message:
      'No Birth Hub 360° você conta com inteligência de prospecção B2B (Nexus), gestão de pipeline 360° (Orbit) e dados enriquecidos de decisores.',
    position: 'left-center',
  },
  {
    id: 3,
    character: 'echo',
    title: 'Echo & Aria · Voz & Cadências',
    message:
      'Na barra inferior e no menu lateral, você acessa o Copiloto IA, o simulador de Roleplay por voz (Echo) e as matrizes de cadência (Aria).',
    position: 'bottom-center',
  },
  {
    id: 4,
    character: 'vanguard',
    title: 'Vanguard · Aceleração de Receita',
    message:
      'Tudo pronto! Os 9 agentes sintéticos do Birth Hub 360° estão a postos para acelerar suas metas comerciais.',
    position: 'center',
  },
];

export function OnboardingTour() {
  const [currentStep, setCurrentStep] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const { theme } = useTheme();

  useEffect(() => {
    const hasSeen = localStorage.getItem('@prospector:has_seen_tour');
    if (!hasSeen) {
      const timer = setTimeout(() => {
        setIsVisible(true);
        SoundFX.playSuccess();
      }, 1500);
      return () => clearTimeout(timer);
    }
    return undefined;
  }, []);

  const handleNext = () => {
    SoundFX.playClick();
    if (currentStep < steps.length - 1) {
      setCurrentStep((prev) => prev + 1);
    } else {
      handleClose();
    }
  };

  const handleClose = () => {
    setIsVisible(false);
    localStorage.setItem('@prospector:has_seen_tour', 'true');
  };

  if (!isVisible) return null;

  const step = steps[currentStep];

  const getPositionClasses = (pos: string) => {
    switch (pos) {
      case 'center':
        return 'top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2';
      case 'left-center':
        return 'top-1/2 left-32 -translate-y-1/2';
      case 'top-right':
        return 'top-20 right-20';
      case 'bottom-center':
        return 'bottom-32 left-1/2 -translate-x-1/2';
      default:
        return 'top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2';
    }
  };

  return (
    <div className="fixed inset-0 z-50 pointer-events-none">
      <AnimatePresence>
        {currentStep === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/55 backdrop-blur-sm pointer-events-auto"
          />
        )}
      </AnimatePresence>

      <motion.div
        layout
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0, opacity: 0 }}
        transition={{ type: 'spring', stiffness: 200, damping: 20 }}
        className={`absolute flex flex-col items-center pointer-events-auto ${getPositionClasses(step.position)}`}
      >
        <div className="relative mb-5">
          <CharacterAvatar character={step.character} state="speaking" size="xl" showStatusDot />
        </div>

        <motion.div
          key={currentStep}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className={`backdrop-blur-xl border p-6 rounded-3xl shadow-2xl max-w-sm flex flex-col items-center text-center relative overflow-hidden ${
            theme === 'light'
              ? 'bg-white/95 border-slate-200 text-slate-800'
              : 'bg-[#14141A]/95 border-white/15 text-[#F8F9FF]'
          }`}
        >
          <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-[#00D4FF] via-[#FF2D9B] to-[#FFC107]" />

          <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-brand mb-2">
            {step.title}
          </span>

          <p className="text-sm font-medium leading-relaxed mb-6">{step.message}</p>

          <div className="flex w-full justify-between items-center mt-1">
            <button
              onClick={handleClose}
              className="text-xs font-mono font-semibold text-ink-2 hover:text-ink transition-colors flex items-center gap-1 cursor-pointer"
            >
              <X size={14} /> Pular Tour
            </button>
            <Button onClick={handleNext} className="bg-brand-active hover:opacity-95 text-white shadow-lg">
              {currentStep === steps.length - 1 ? 'Começar' : 'Avançar'}{' '}
              <ChevronRight size={16} className="ml-1" />
            </Button>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
