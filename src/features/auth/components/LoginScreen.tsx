import React, { useState } from 'react';
import { Logo } from '@/components/Logo';
import { CharacterAvatar } from '@/components/ui/CharacterAvatar';
import { Mail, Lock, ArrowRight, ShieldCheck, AlertCircle, User, Eye, EyeOff } from 'lucide-react';
import { authClient } from '@/lib/auth-client';
import { useBrand, brandForEmail } from '@/contexts/BrandContext';
import { useNavigate } from 'react-router-dom';
import { ResetPasswordScreen } from './ResetPasswordScreen';

export const LoginScreen: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isSignUp, setIsSignUp] = useState(false);
  const [isForgotPassword, setIsForgotPassword] = useState(false);
  const [resetSuccessMsg, setResetSuccessMsg] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { setActiveBrand } = useBrand();
  const { refetch: refetchSession } = authClient.useSession();
  const navigate = useNavigate();

  const validateEmail = (emailStr: string) => {
    const cleanEmail = emailStr.trim().toLowerCase();
    return (
      cleanEmail.endsWith('@birthhub360.com') ||
      cleanEmail.endsWith('@birthhub360.com.br') ||
      cleanEmail.endsWith('@atlasgr.com.br') ||
      cleanEmail.endsWith('@totaltrac.com.br')
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setResetSuccessMsg('');

    if (!email || !password || (isSignUp && !name)) {
      setError('Por favor, preencha todos os campos.');
      return;
    }

    if (!validateEmail(email)) {
      setError('Acesso restrito a colaboradores (@birthhub360.com, @atlasgr.com.br ou @totaltrac.com.br).');
      return;
    }

    if (password.length < 8) {
      setError('A senha deve ter pelo menos 8 caracteres.');
      return;
    }

    setLoading(true);
    try {
      const detectedBrand = brandForEmail(email);

      if (isSignUp) {
        const { error: signUpError } = await authClient.signUp.email({
          email: email.trim().toLowerCase(),
          password,
          name: name.trim(),
        });
        if (signUpError) {
          setError(signUpError.message || 'Erro ao criar conta. Verifique os dados ou tente novamente.');
        } else {
          setActiveBrand(detectedBrand ?? 'birthhub360');
          await refetchSession();
          navigate('/app');
        }
      } else {
        const { error: signInError } = await authClient.signIn.email({
          email: email.trim().toLowerCase(),
          password,
        });
        if (signInError) {
          if (signInError.status === 401 || signInError.message?.toLowerCase().includes('invalid')) {
            setError('E-mail ou senha incorretos.');
          } else {
            setError(signInError.message || 'Falha na autenticação. Verifique suas credenciais.');
          }
        } else {
          setActiveBrand(detectedBrand ?? 'birthhub360');
          await refetchSession();
          navigate('/app');
        }
      }
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Ocorreu um erro inesperado na comunicação com o servidor.';
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  const handleForgotPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setResetSuccessMsg('');

    if (!email) {
      setError('Por favor, digite seu e-mail corporativo.');
      return;
    }

    if (!validateEmail(email)) {
      setError('Acesso restrito a colaboradores (@birthhub360.com, @atlasgr.com.br ou @totaltrac.com.br).');
      return;
    }

    setLoading(true);
    try {
      const { error: resetError } = await authClient.requestPasswordReset({
        email: email.trim().toLowerCase(),
        redirectTo: window.location.origin + '/login?reset=true',
      });

      if (resetError) {
        setError(resetError.message || 'Erro ao solicitar redefinição de senha.');
      } else {
        setResetSuccessMsg('Se o e-mail estiver cadastrado, você receberá um link para redefinir sua senha em instantes.');
      }
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Ocorreu um erro ao conectar com o servidor.';
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  if (
    window.location.search.includes('token=') ||
    window.location.search.includes('reset=true') ||
    window.location.pathname.includes('/reset-password')
  ) {
    return <ResetPasswordScreen />;
  }

  return (
    <div className="min-h-screen bg-[#0D0D0D] flex flex-col justify-center items-center p-4 relative overflow-hidden">
      {/* Background Ambience — Birth Hub 360° Orbital Glow */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-[#00D4FF]/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-[#FF2D9B]/10 blur-[120px] rounded-full" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(0,212,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,212,255,0.03)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_70%,transparent_100%)]" />
      </div>

      <div className="w-full max-w-md bg-[#14141A]/90 backdrop-blur-xl border border-[#22222E] rounded-2xl p-8 shadow-2xl relative z-10 animate-in fade-in zoom-in-95 duration-500">
        <div className="flex flex-col items-center mb-8">
          <div className="mb-6 p-4 bg-[#1C1C26] rounded-2xl border border-[#00D4FF]/25 shadow-inner flex items-center gap-3">
            <Logo className="h-10" />
          </div>
          <div className="flex items-center gap-2 mb-2 px-3 py-1 rounded-full bg-[#1C1C26] border border-[#2E2E3E]">
            <CharacterAvatar character="sudo" size="xs" state={loading ? 'processing' : 'idle'} showStatusDot={false} />
            <span className="text-[10px] font-mono uppercase tracking-widest text-[#FF2D9B]">
              Governança Sudo • Zero Trust
            </span>
          </div>
          <h1 className="text-2xl font-bold text-[#00D4FF] tracking-tight text-center font-display">
            Birth Hub 360°
          </h1>
          <span className="text-slate-400 text-sm mt-2 text-center block">
            {isForgotPassword
              ? 'Recuperação de Acesso Corporativo'
              : 'Acesso restrito a colaboradores Birth Hub 360°'}
          </span>
        </div>

        {isForgotPassword ? (
          <form onSubmit={handleForgotPassword} className="space-y-5">
            {error && (
              <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-xl flex items-start gap-3 text-red-400 text-xs animate-in fade-in slide-in-from-top-2">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <p>{error}</p>
              </div>
            )}
            {resetSuccessMsg && (
              <div className="p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-xl flex items-start gap-3 text-emerald-400 text-xs animate-in fade-in slide-in-from-top-2">
                <ShieldCheck className="w-5 h-5 shrink-0 mt-0.5" />
                <p className="leading-relaxed">{resetSuccessMsg}</p>
              </div>
            )}

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-wider ml-1">
                Seu E-mail Corporativo
              </label>
              <div className="relative">
                <Mail className="w-5 h-5 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="seu.nome@atlasgr.com.br ou @totaltrac.com.br"
                  className="w-full bg-[#1C1C26] border border-[#22222E] focus:border-[#00D4FF] rounded-xl pl-11 pr-4 py-3 text-sm text-slate-100 placeholder-slate-600 focus:outline-none focus:ring-1 focus:ring-[#00D4FF] transition-all"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading || !!resetSuccessMsg}
              className="w-full bg-[#0369A1] hover:bg-[#0284C7] text-white font-bold py-3.5 px-4 rounded-xl transition-all flex items-center justify-center gap-2 shadow-lg shadow-[#00D4FF]/20 disabled:opacity-50 disabled:cursor-not-allowed mt-2"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  <span>Enviar Link de Recuperação</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>

            <div className="text-center mt-4 pt-2 border-t border-white/5">
              <button
                type="button"
                onClick={() => {
                  setIsForgotPassword(false);
                  setError('');
                  setResetSuccessMsg('');
                }}
                className="text-xs text-slate-400 hover:text-[#00D4FF] transition-colors"
              >
                Voltar para o Login
              </button>
            </div>
          </form>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            {error && (
              <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-xl flex items-start gap-3 text-red-400 text-xs animate-in fade-in slide-in-from-top-2">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <p>{error}</p>
              </div>
            )}

            {isSignUp && (
              <div className="space-y-1.5 animate-in fade-in slide-in-from-top-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider ml-1">
                  Nome Completo
                </label>
                <div className="relative">
                  <User className="w-5 h-5 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Ex: Marcelo Nascimento"
                    className="w-full bg-[#1C1C26] border border-[#22222E] focus:border-[#00D4FF] rounded-xl pl-11 pr-4 py-3 text-sm text-slate-100 placeholder-slate-600 focus:outline-none focus:ring-1 focus:ring-[#00D4FF] transition-all"
                    required={isSignUp}
                  />
                </div>
              </div>
            )}

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-wider ml-1">
                E-mail Corporativo
              </label>
              <div className="relative">
                <Mail className="w-5 h-5 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="seu.nome@atlasgr.com.br ou @totaltrac.com.br"
                  className="w-full bg-[#1C1C26] border border-[#22222E] focus:border-[#00D4FF] rounded-xl pl-11 pr-4 py-3 text-sm text-slate-100 placeholder-slate-600 focus:outline-none focus:ring-1 focus:ring-[#00D4FF] transition-all"
                  required
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between ml-1">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                  Senha
                </label>
                {!isSignUp && (
                  <button
                    type="button"
                    onClick={() => {
                      setIsForgotPassword(true);
                      setError('');
                    }}
                    className="text-xs text-[#00D4FF] hover:text-[#FF2D9B] transition-colors"
                  >
                    Esqueceu a senha?
                  </button>
                )}
              </div>
              <div className="relative">
                <Lock className="w-5 h-5 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-[#1C1C26] border border-[#22222E] focus:border-[#00D4FF] rounded-xl pl-11 pr-11 py-3 text-sm text-slate-100 placeholder-slate-600 focus:outline-none focus:ring-1 focus:ring-[#00D4FF] transition-all"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 transition-colors focus:outline-none"
                  tabIndex={-1}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#0369A1] hover:bg-[#0284C7] text-white font-bold py-3.5 px-4 rounded-xl transition-all flex items-center justify-center gap-2 shadow-lg shadow-[#00D4FF]/20 disabled:opacity-50 disabled:cursor-not-allowed mt-2"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  <span>{isSignUp ? 'Criar Nova Conta' : 'Entrar na Plataforma'}</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>

            <div className="text-center mt-4">
              <button
                type="button"
                onClick={() => {
                  setIsSignUp(!isSignUp);
                  setError('');
                }}
                className="text-xs text-slate-400 hover:text-[#00D4FF] transition-colors"
              >
                {isSignUp
                  ? 'Já possui uma conta? Faça login'
                  : 'Não possui conta? Registrar Novo Acesso'}
              </button>
            </div>
          </form>
        )}

        <div className="mt-8 pt-6 border-t border-white/10 flex items-center justify-center gap-2 text-xs text-slate-500">
          <ShieldCheck className="w-4 h-4 text-emerald-500" />
          <span>Ambiente Seguro • Criptografia Ponta a Ponta</span>
        </div>
      </div>
    </div>
  );
};
