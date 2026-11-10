import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowRight, ShieldCheck, Lock } from 'lucide-react';
import { GoogleLogo } from '../../../components/ui/ToolLogos';

interface GoogleLoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (email: string) => void;
}

export const GoogleLoginModal: React.FC<GoogleLoginModalProps> = ({ isOpen, onClose, onSuccess }) => {
  const [step, setStep] = useState<'email' | 'password' | 'loading'>('email');
  const [email, setEmail] = useState('comercial@birthhub360.com.br');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.includes('@')) {
      setError('Digite um e-mail ou telefone válido');
      return;
    }
    setError('');
    setStep('password');
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password.length < 4) {
      setError('Digite sua senha');
      return;
    }
    setError('');
    setStep('loading');
    setTimeout(() => {
      onSuccess(email);
      setStep('email');
      setPassword('');
    }, 1500);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 10 }}
          className="bg-surface text-ink w-full max-w-[450px] rounded-2xl shadow-2xl overflow-hidden relative border border-line"
        >
          {step === 'loading' && (
            <div className="absolute top-0 left-0 right-0 h-1 bg-surface-2 overflow-hidden">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '100%' }}
                transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
                className="h-full bg-[#00D4FF] w-1/2"
              />
            </div>
          )}

          <button
            onClick={onClose}
            aria-label="Fechar login com Google"
            className="absolute top-4 right-4 p-2 text-ink-2 hover:text-ink hover:bg-surface-2 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="p-8 sm:p-10">
            <div className="flex flex-col items-center text-center mb-8">
              <GoogleLogo className="w-12 h-12 mb-4" />
              <h2 className="text-2xl font-display font-bold text-[var(--color-heading-cyan)]">
                {step === 'email' ? 'Fazer login' : 'Olá'}
              </h2>
              <p className="text-sm text-ink-2 mt-2">
                {step === 'email' ? (
                  'Prosseguir para o Google Workspace (Birth Hub 360°)'
                ) : (
                  <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-line text-xs font-mono font-medium text-ink mt-1">
                    <span className="w-4 h-4 rounded-full bg-[#00D4FF] text-[#0D0D0D] flex items-center justify-center text-[10px] font-bold">
                      {email.charAt(0).toUpperCase()}
                    </span>
                    {email}
                  </span>
                )}
              </p>
            </div>

            {step === 'email' && (
              <form onSubmit={handleNext} className="space-y-6">
                <div>
                  <div className="relative">
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className={`w-full px-4 py-3.5 rounded-lg border bg-surface-2 ${
                        error ? 'border-red-500 focus:border-red-500' : 'border-line focus:border-brand'
                      } text-ink focus:outline-none focus:ring-1 focus:ring-brand transition-all text-base`}
                      placeholder="E-mail ou telefone"
                    />
                  </div>
                  {error && <p className="text-xs text-red-500 mt-1.5 flex items-center gap-1">{error}</p>}
                  <button type="button" className="text-sm font-medium text-brand hover:underline mt-2 block">
                    Esqueceu seu e-mail?
                  </button>
                </div>

                <div className="text-xs text-ink-2 leading-relaxed">
                  Não está no seu computador? Use o modo visitante para fazer login com privacidade.{' '}
                  <a
                    href="https://support.google.com/chrome/answer/6130773"
                    target="_blank"
                    rel="noreferrer"
                    className="text-brand font-medium hover:underline"
                  >
                    Saiba mais
                  </a>
                </div>

                <div className="flex items-center justify-between pt-4">
                  <button
                    type="button"
                    className="text-sm font-medium text-brand hover:bg-brand/10 px-4 py-2 rounded-md transition-colors -ml-4"
                  >
                    Criar conta
                  </button>
                  <button
                    type="submit"
                    className="bg-brand-active hover:opacity-95 text-white font-medium text-sm px-6 py-2.5 rounded-md shadow-sm transition-colors"
                  >
                    Avançar
                  </button>
                </div>
              </form>
            )}

            {step === 'password' && (
              <form onSubmit={handleLogin} className="space-y-6">
                <div>
                  <div className="relative">
                    <input
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className={`w-full px-4 py-3.5 rounded-lg border bg-surface-2 ${
                        error ? 'border-red-500 focus:border-red-500' : 'border-line focus:border-brand'
                      } text-ink focus:outline-none focus:ring-1 focus:ring-brand transition-all text-base`}
                      placeholder="Digite sua senha"
                    />
                  </div>
                  {error && <p className="text-xs text-red-500 mt-1.5 flex items-center gap-1">{error}</p>}
                  <button type="button" className="text-sm font-medium text-brand hover:underline mt-2 block">
                    Esqueceu a senha?
                  </button>
                </div>

                <div className="bg-brand/10 border border-brand/25 rounded-lg p-3 flex items-start gap-3">
                  <ShieldCheck className="w-5 h-5 text-brand shrink-0 mt-0.5" />
                  <p className="text-xs text-ink-2 leading-relaxed">
                    Ao prosseguir, você autoriza o <strong>Birth Hub 360°</strong> a acessar e gerenciar seus eventos do Google Calendar e criar links do Google Meet.
                  </p>
                </div>

                <div className="flex items-center justify-between pt-4">
                  <button
                    type="button"
                    onClick={() => setStep('email')}
                    className="text-sm font-medium text-ink-2 hover:bg-surface-2 px-4 py-2 rounded-md transition-colors -ml-4"
                  >
                    Voltar
                  </button>
                  <button
                    type="submit"
                    className="bg-brand-active hover:opacity-95 text-white font-medium text-sm px-6 py-2.5 rounded-md shadow-sm transition-colors flex items-center gap-2"
                  >
                    Conectar Conta <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </form>
            )}

            {step === 'loading' && (
              <div className="py-12 flex flex-col items-center justify-center text-center space-y-4">
                <div className="w-12 h-12 rounded-full border-4 border-line border-t-[#00D4FF] animate-spin" />
                <p className="text-sm font-medium text-ink-2">Autenticando e sincronizando calendário...</p>
                <p className="text-xs text-ink-2 flex items-center gap-1">
                  <Lock className="w-3 h-3" /> Conexão segura OAuth 2.0 · Spark
                </p>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
