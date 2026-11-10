import { useState } from 'react';
import { motion } from 'framer-motion';
import { AlertCircle, ArrowRight, KeyRound, Loader2 } from 'lucide-react';
import { authClient } from '../../../lib/auth-client';
import { Logo } from '../../../components/Logo';

export function ChangePasswordGate() {
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (newPassword.length < 8) {
      setError('A nova senha precisa ter pelo menos 8 caracteres.');
      return;
    }
    if (newPassword !== confirmPassword) {
      setError('As senhas não coincidem.');
      return;
    }

    setIsSubmitting(true);
    const changeResult = await authClient.changePassword({ currentPassword, newPassword });
    if (changeResult.error) {
      setError(changeResult.error.message || 'Não foi possível trocar a senha. Confira a senha atual.');
      setIsSubmitting(false);
      return;
    }

    const clearResult = await authClient.updateUser({ mustChangePassword: false });
    if (clearResult?.error) {
      setError('Senha trocada, mas não consegui liberar o acesso automaticamente. Recarregue a página.');
      setIsSubmitting(false);
      return;
    }

    window.location.href = '/app';
  };

  return (
    <div className="min-h-screen bg-bg text-ink flex items-center justify-center relative overflow-hidden font-sans p-4">
      <div className="w-full max-w-md relative z-10">
        <div className="glass-panel p-8 sm:p-10 rounded-[2.25rem] border border-line bg-surface/95 shadow-2xl relative overflow-hidden">
          <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#00D4FF] via-[#FF2D9B] to-[#FFC107]" />

          <div className="flex flex-col items-center mb-6 text-center">
            <div className="mb-3">
              <Logo size={52} showText={false} />
            </div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-brand/10 text-brand text-[10px] font-mono uppercase tracking-wider mb-2">
              <KeyRound size={12} /> Governança Sudo · Birth Hub 360°
            </div>
            <h1 className="text-xl font-extrabold font-display text-[var(--color-heading-cyan)]">
              Troque sua senha para continuar
            </h1>
            <p className="text-ink-2 text-xs mt-2">
              Sua conta foi criada com uma senha temporária. Defina uma senha nova antes de acessar o Birth Hub 360°.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                className="bg-danger/10 border border-danger/30 text-danger p-3.5 rounded-2xl text-xs flex items-start gap-2.5"
              >
                <AlertCircle size={16} className="shrink-0 mt-0.5" />
                <p>{error}</p>
              </motion.div>
            )}

            <div>
              <label className="block text-[10px] font-mono font-bold text-ink-2 uppercase tracking-wider mb-1.5 ml-1">
                Senha temporária (atual)
              </label>
              <input
                type="password"
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                className="w-full bg-surface-2 border border-line rounded-2xl px-4 py-3.5 text-xs text-ink placeholder-ink-2 focus:outline-none focus:ring-2 focus:ring-brand transition-all"
                placeholder="A senha que você recebeu"
                required
              />
            </div>

            <div>
              <label className="block text-[10px] font-mono font-bold text-ink-2 uppercase tracking-wider mb-1.5 ml-1">
                Nova senha
              </label>
              <input
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="w-full bg-surface-2 border border-line rounded-2xl px-4 py-3.5 text-xs text-ink placeholder-ink-2 focus:outline-none focus:ring-2 focus:ring-brand transition-all"
                placeholder="Mínimo 8 caracteres"
                required
              />
            </div>

            <div>
              <label className="block text-[10px] font-mono font-bold text-ink-2 uppercase tracking-wider mb-1.5 ml-1">
                Confirme a nova senha
              </label>
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full bg-surface-2 border border-line rounded-2xl px-4 py-3.5 text-xs text-ink placeholder-ink-2 focus:outline-none focus:ring-2 focus:ring-brand transition-all"
                placeholder="Repita a nova senha"
                required
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting || !currentPassword || !newPassword || !confirmPassword}
              className="w-full mt-2 bg-brand-active text-white py-3.5 rounded-2xl font-display font-extrabold text-xs shadow-lg hover:scale-[1.01] active:scale-[0.98] transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
            >
              {isSubmitting ? (
                <Loader2 className="animate-spin" size={18} />
              ) : (
                <>
                  Trocar senha e entrar <ArrowRight size={16} />
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
