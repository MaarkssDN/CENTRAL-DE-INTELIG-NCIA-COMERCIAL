import { useState, useEffect } from 'react';
import { Mic, Sparkles, Volume2, Command, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useBrand } from '../../contexts/BrandContext';
import { navigationBus } from '../../lib/navigationBus';
import { clientLogger } from '../../lib/clientLogger';
import { CharacterAvatar } from './CharacterAvatar';

export function VoiceCommandWidget() {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [lastAction, setLastAction] = useState<string | null>(null);
  const [recognition, setRecognition] = useState<SpeechRecognitionLike | null>(null);
  const { setActiveBrand } = useBrand();

  useEffect(() => {
    const SpeechRecognitionAPI = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognitionAPI) {
      const rec = new SpeechRecognitionAPI();
      rec.continuous = false;
      rec.interimResults = true;
      rec.lang = 'pt-BR';

      rec.onresult = (event) => {
        const currentText = Array.from(event.results)
          .map((result) => result[0].transcript)
          .join('');

        setTranscript(currentText);
        const textLower = currentText.toLowerCase();

        const navigateOrReportFailure = (tab: string, successLabel: string) => {
          const navigated = navigationBus.requestNavigation(tab);
          setLastAction(
            navigated
              ? successLabel
              : 'Não consegui navegar até aqui agora — tente de novo em instantes.'
          );
          stopListening();
        };

        if (textLower.includes('crm') || textLower.includes('pipeline') || textLower.includes('orbit')) {
          navigateOrReportFailure('crm', 'Navegou para o CRM Board');
        } else if (textLower.includes('prospector') || textLower.includes('buscar lead') || textLower.includes('nexus')) {
          navigateOrReportFailure('prospect', 'Navegou para o Prospector');
        } else if (textLower.includes('inteligência') || textLower.includes('metodologia') || textLower.includes('core') || textLower.includes('copiloto')) {
          navigateOrReportFailure('intelligence', 'Abriu o Hub de IA');
        } else if (textLower.includes('roleplay') || textLower.includes('echo')) {
          navigateOrReportFailure('roleplay', 'Echo iniciou o Simulador de Voz');
        } else if (textLower.includes('dashboard') || textLower.includes('vanguard') || textLower.includes('meta')) {
          navigateOrReportFailure('dashboard', 'Vanguard abriu o Dashboard de Performance');
        } else if (textLower.includes('analytics') || textLower.includes('oracle') || textLower.includes('forecast')) {
          navigateOrReportFailure('analytics', 'Oracle abriu Inteligência Preditiva & Analytics');
        } else if (textLower.includes('integra') || textLower.includes('spark') || textLower.includes('automa')) {
          navigateOrReportFailure('integrations', 'Spark abriu o Hub de Integrações');
        } else if (textLower.includes('configura') || textLower.includes('sudo')) {
          navigateOrReportFailure('settings', 'Sudo abriu Governança & Configurações');
        } else if (textLower.includes('atlas') || textLower.includes('atlas gr')) {
          setActiveBrand('atlasgr');
          setLastAction('Alternou para operação Birth Hub 360°');
          stopListening();
        } else if (textLower.includes('total track') || textLower.includes('totaltrac')) {
          setActiveBrand('totaltrac');
          setLastAction('Alternou para operação Birth Hub 360°');
          stopListening();
        } else if (textLower.includes('contato') || textLower.includes('contatos')) {
          navigateOrReportFailure('contacts', 'Navegou para Lista de Contatos');
        } else if (textLower.includes('empresa') || textLower.includes('empresas')) {
          navigateOrReportFailure('companies', 'Navegou para Lista de Empresas');
        } else if (currentText.trim().length > 0 && event.results[event.results.length - 1]?.isFinal) {
          setLastAction('Não entendi o comando. Tente: CRM, Prospector, Contatos, Empresas ou Inteligência.');
          stopListening();
        }
      };

      rec.onerror = () => {
        setIsListening(false);
      };

      rec.onend = () => {
        setIsListening(false);
      };

      setRecognition(rec);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [setActiveBrand]);

  const toggleListening = () => {
    if (!recognition) {
      alert('Seu navegador não suporta reconhecimento de voz. Experimente usar o Google Chrome.');
      return;
    }

    if (isListening) {
      stopListening();
    } else {
      setTranscript('');
      setLastAction(null);
      setIsListening(true);
      try {
        recognition.start();
      } catch (err) {
        clientLogger.error({ err }, 'Falha ao iniciar reconhecimento de voz');
      }
    }
  };

  const stopListening = () => {
    setIsListening(false);
    if (recognition) {
      try {
        recognition.stop();
      } catch (err) {
        clientLogger.error({ err }, 'Falha ao parar reconhecimento de voz');
      }
    }
  };

  return (
    <div className="fixed bottom-6 right-24 z-[900]">
      <div className="relative group">
        <button
          onClick={toggleListening}
          aria-label="Comando de Voz por Microfone — Agente Echo"
          className={`flex items-center justify-center w-14 h-14 rounded-2xl text-white shadow-2xl transition-all duration-300 border border-line cursor-pointer ${
            isListening
              ? 'bg-red-600 animate-pulse ring-4 ring-red-500/40'
              : 'bg-[#14141A] hover:scale-105 active:scale-95 shadow-[0_10px_30px_rgba(0,212,255,0.28)]'
          }`}
        >
          {isListening ? (
            <Volume2 className="w-7 h-7 animate-bounce text-white" />
          ) : (
            <div className="relative flex items-center justify-center">
              <CharacterAvatar character="echo" state="idle" size="sm" showStatusDot={false} showHalo={false} />
              <Mic className="w-3.5 h-3.5 text-[#00D4FF] absolute -bottom-1 -right-1 bg-[#0D0D0D] rounded-full p-0.5" />
            </div>
          )}
        </button>

        {/* Tooltip Hover */}
        <div className="absolute right-16 top-1/2 -translate-y-1/2 px-3 py-1.5 rounded-xl bg-surface text-ink text-xs font-bold whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-xl border border-line flex items-center gap-1.5">
          <Command className="w-3.5 h-3.5 text-brand" />
          <span>Echo Voice ({isListening ? 'Ouvindo...' : 'Clique para Falar'})</span>
        </div>
      </div>

      {/* Painel de Transcrição e Feedback de Voz */}
      <AnimatePresence>
        {(isListening || lastAction || transcript) && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            className="absolute bottom-16 right-0 w-76 p-4 rounded-2xl bg-surface border border-brand/30 shadow-2xl backdrop-blur-xl text-xs space-y-2 z-50"
          >
            <div className="flex items-center justify-between border-b border-line pb-2">
              <span className="font-extrabold text-brand flex items-center gap-2">
                <CharacterAvatar
                  character="echo"
                  state={isListening ? 'listening' : 'speaking'}
                  size="xs"
                  showStatusDot={false}
                  showHalo={false}
                />
                <Sparkles className="w-3.5 h-3.5 text-brand animate-pulse" /> Echo · Assistente de Voz
              </span>
              <button
                onClick={() => {
                  setTranscript('');
                  setLastAction(null);
                }}
                className="text-[10px] font-mono text-ink-2 hover:text-ink"
              >
                Limpar
              </button>
            </div>

            {isListening && (
              <div className="space-y-1 text-center py-2">
                <p className="text-ink-2 italic animate-pulse">
                  &quot;Diga: Orbit (CRM), Nexus (Prospector), Core (IA), Vanguard (Dashboard)...&quot;
                </p>
                {transcript && (
                  <p className="text-ink font-bold bg-surface-2 p-2 rounded-xl border border-line">
                    {transcript}
                  </p>
                )}
              </div>
            )}

            {lastAction && (
              <div className="p-2.5 rounded-xl bg-success/10 border border-success/30 text-success flex items-center gap-2">
                <Check className="w-4 h-4 text-success shrink-0" />
                <span className="font-bold">{lastAction}</span>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
