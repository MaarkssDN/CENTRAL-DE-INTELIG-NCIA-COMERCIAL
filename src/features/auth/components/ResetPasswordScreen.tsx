import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Lock, ArrowRight, Loader2, AlertCircle, CheckCircle2, KeyRound } from 'lucide-react';
import { Logo } from '../../../components/Logo';

export function ResetPasswordScreen() {
  const params = new URLSearchParams(window.location.search);
  const token = params.get('token') || '';
  const urlError = params.get('error') || '';

  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(
    urlError === 'INVALID_TOKEN' ? 'Este link de recuperação é inválido ou expirou. Solicite um novo.' : ''
  );
  const [done, setDone] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!token) {
      setError('Token de recuperação ausente na URL. Solicite um novo link na tela de login.');
      return;
    }

    if (newPassword.length < 8) {
      setError('A nova senha deve ter no mínimo 8 caracteres.');
      return;
    }

    if (newPassword !== confirmPassword) {
      setError('As senhas digitadas não coincidem.');
      return;
    }

    setIsLoading(true);
    try {
      const res = await fetch('/api/auth/reset-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ newPassword, token }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setError(data?.message || 'Não foi possível redefinir a senha. O link pode ter expirado.');
        setIsLoading(false);
        return;
      }

      setDone(true);
      setIsLoading(false);
      setTimeout(() => {
        window.location.href = '/login';
      }, 2200);
    } catch {
      setError('Erro de conexão com o servidor. Tente novamente.');
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-bg text-ink flex items-center justify-center relative overflow-hidden font-sans p-4">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[560px] bg-gradient-to-tr from-[#00D4FF]/15 via-[#FF2D9B]/10 to-transparent rounded-full blur-[130px] pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="w-full max-w-md relative z-10"
      >
        <div className="glass-panel p-8 sm:p-10 rounded-[2.25rem] border border-line bg-surface/95 backdrop-blur-2xl shadow-2xl relative overflow-hidden">
          <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#00D4FF] via-[#FF2D9B] to-[#FFC107]" />

          <div className="flex flex-col items-center mb-8 text-center relative z-10">
            <div className="mb-3">
              <Logo size={56} showText={false} />
            </div>
            <h1 className="text-2xl font-extrabold font-display tracking-tight text-[var(--color-heading-cyan)]">
              Definir Nova Senha
            </h1>
            <p className="text-ink-2 text-xs mt-1 font-medium">
              Birth Hub 360° · Sistema Operacional de Revenue Intelligence
            </p>
          </div>

          {done ? (
            <div className="bg-emerald-500/10 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 p-4 rounded-2xl text-xs font-medium flex items-start gap-2.5">
              <CheckCircle2 size={18} className="shrink-0 mt-0.5" />
              <p>Senha redefinida com sucesso! Redirecionando para o login...</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 relative z-10">
              {error && (
                <div className="bg-danger/10 border border-danger/30 text-danger p-3.5 rounded-2xl text-xs font-medium flex items-start gap-2.5">
                  <AlertCircle size={16} className="shrink-0 mt-0.5" />
                  <p>{error}</p>
                </div>
              )}

              <div>
                <label className="block text-[10px] font-mono font-bold text-ink-2 uppercase tracking-wider mb-1.5 ml-1">
                  Nova Senha
                </label>
                <div className="relative">
                  <Lock size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-ink-2" />
                  <input
                    type="password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="Mínimo de 8 caracteres"
                    className="w-full bg-surface-2 border border-line rounded-2xl pl-11 pr-4 py-3.5 text-xs text-ink placeholder-ink-2 focus:outline-none focus:ring-2 focus:ring-brand transition-all"
                    required
                    minLength={8}
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-mono font-bold text-ink-2 uppercase tracking-wider mb-1.5 ml-1">
                  Confirmar Nova Senha
                </label>
                <div className="relative">
                  <KeyRound size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-ink-2" />
                  <input
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Repita a nova senha"
                    className="w-full bg-surface-2 border border-line rounded-2xl pl-11 pr-4 py-3.5 text-xs text-ink placeholder-ink-2 focus:outline-none focus:ring-2 focus:ring-brand transition-all"
                    required
                    minLength={8}
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoading || !token}
                className="w-full mt-2 bg-brand-active text-white py-3.5 rounded-2xl font-display font-extrabold text-xs shadow-lg hover:scale-[1.01] active:scale-[0.98] transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
              >
                {isLoading ? (
                  <Loader2 className="animate-spin" size={18} />
                ) : (
                  <>
                    Salvar Nova Senha <ArrowRight size={16} />
                  </>
                )}
              </button>

              <div className="text-center pt-2">
                <a href="/login" className="text-xs text-ink-2 hover:text-ink font-semibold transition-colors">
                  Voltar para o login
                </a>
              </div>
            </form>
          )}
        </div>
      </motion.div>
    </div>
  );
}
