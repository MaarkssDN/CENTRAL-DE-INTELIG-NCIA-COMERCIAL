import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, User, RefreshCw, MessageSquare, ArrowRight, ShieldAlert } from 'lucide-react';
import { api } from '../../../lib/api';
import { CharacterAvatar } from '../../../components/ui/CharacterAvatar';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export const SalesCopilotWidget: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      role: 'assistant',
      content:
        'Olá! Sou o Core, seu Copiloto de Vendas do Birth Hub 360°. Tenho acesso ao nosso Playbook Comercial, tabela de preços, cases de sucesso e argumentos contra objeções. Como posso ajudar você a fechar mais negócios hoje?',
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async (e?: React.FormEvent, presetQuestion?: string) => {
    if (e) e.preventDefault();
    const question = presetQuestion || input.trim();
    if (!question || isLoading) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: question,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    try {
      const history = messages.slice(1).map((m) => ({ role: m.role, content: m.content }));
      const response = await api.post<{ answer?: string; data?: { answer?: string } }>('/intelligence/copilot', { question, history });

      const aiMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: response.answer || response.data?.answer || 'Não consegui processar sua pergunta no momento.',
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, aiMsg]);
    } catch {
      const errorMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: 'Erro ao conectar com o servidor de Inteligência Artificial. Tente novamente em instantes.',
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const quickPrompts = [
    'O cliente achou nossa solução cara comparada à concorrência. O que responder?',
    'Qual é o discurso ideal para abordar um Diretor de Logística no LinkedIn?',
    'Quais são os nossos principais diferenciais em Gerenciamento de Risco e Telemetria?',
    'Crie um e-mail de follow-up para um lead que sumiu após a proposta.',
  ];

  return (
    <div className="bg-surface border border-line rounded-3xl flex flex-col h-[600px] overflow-hidden shadow-2xl">
      {/* Header */}
      <div className="p-5 border-b border-line bg-surface-2/80 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <CharacterAvatar
            character="core"
            state={isLoading ? 'processing' : 'idle'}
            size="md"
            showStatusDot
          />
          <div>
            <h3 className="text-sm font-bold font-display text-[var(--color-heading-cyan)] flex items-center gap-2">
              Core · Copiloto de Vendas Birth Hub 360°
              <span className="px-2 py-0.5 text-[10px] font-mono uppercase tracking-wider bg-[#8B7DFF]/15 text-[#8B7DFF] rounded-full border border-[#8B7DFF]/30">
                RAG Ativo
              </span>
            </h3>
            <p className="text-xs text-ink-2">Baseado nos documentos e playbooks da sua organização</p>
          </div>
        </div>
        <button
          onClick={() => setMessages([messages[0]])}
          className="p-2 text-ink-2 hover:text-ink hover:bg-surface rounded-lg transition-colors"
          title="Limpar conversa"
        >
          <RefreshCw className="w-4 h-4" />
        </button>
      </div>

      {/* Chat Area */}
      <div className="flex-1 overflow-y-auto p-5 space-y-4">
        <AnimatePresence initial={false}>
          {messages.map((msg) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
            >
              <div className="w-8 h-8 rounded-full flex items-center justify-center shrink-0">
                {msg.role === 'user' ? (
                  <div className="w-8 h-8 rounded-full bg-surface-2 border border-line flex items-center justify-center text-ink">
                    <User className="w-4 h-4" />
                  </div>
                ) : (
                  <CharacterAvatar character="core" state="idle" size="sm" showHalo={false} />
                )}
              </div>
              <div
                className={`max-w-[80%] rounded-2xl p-4 text-sm leading-relaxed ${
                  msg.role === 'user'
                    ? 'bg-brand-active text-white rounded-tr-none shadow-lg'
                    : 'bg-surface-2 border border-line text-ink rounded-tl-none'
                }`}
              >
                <div className="whitespace-pre-wrap">{msg.content}</div>
                <div
                  className={`text-[10px] font-mono mt-2 ${
                    msg.role === 'user' ? 'text-white/75 text-right' : 'text-ink-2'
                  }`}
                >
                  {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {isLoading && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex gap-3">
            <CharacterAvatar character="core" state="processing" size="sm" showHalo={false} />
            <div className="bg-surface-2 border border-line rounded-2xl rounded-tl-none p-4 flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-[#00D4FF] animate-bounce" style={{ animationDelay: '0ms' }} />
              <div className="w-2 h-2 rounded-full bg-[#8B7DFF] animate-bounce" style={{ animationDelay: '150ms' }} />
              <div className="w-2 h-2 rounded-full bg-[#FF2D9B] animate-bounce" style={{ animationDelay: '300ms' }} />
              <span className="text-xs font-mono text-ink-2 ml-2">Core consultando base de conhecimento...</span>
            </div>
          </motion.div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Quick Prompts */}
      {messages.length === 1 && (
        <div className="px-5 pb-3">
          <p className="text-[11px] font-mono font-semibold text-ink-2 uppercase tracking-wider mb-2 flex items-center gap-1.5">
            <MessageSquare className="w-3 h-3 text-brand" /> Perguntas Frequentes dos Vendedores:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {quickPrompts.map((prompt, idx) => (
              <button
                key={idx}
                onClick={() => handleSend(undefined, prompt)}
                className="text-left p-2.5 rounded-xl bg-surface-2 hover:bg-line/50 border border-line hover:border-brand/40 transition-all group flex items-center justify-between gap-2 cursor-pointer"
              >
                <span className="text-xs text-ink-2 group-hover:text-ink line-clamp-1">{prompt}</span>
                <ArrowRight className="w-3.5 h-3.5 text-ink-2 group-hover:text-brand shrink-0 transition-transform group-hover:translate-x-0.5" />
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Input Area */}
      <form onSubmit={(e) => handleSend(e)} className="p-4 border-t border-line bg-surface-2/60">
        <div className="relative flex items-center">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Pergunte sobre preços, objeções, scripts ou detalhes técnicos..."
            className="w-full bg-surface border border-line rounded-xl pl-4 pr-12 py-3 text-sm text-ink placeholder-ink-2 focus:outline-none focus:border-brand transition-colors"
            disabled={isLoading}
          />
          <button
            type="submit"
            disabled={!input.trim() || isLoading}
            className="absolute right-2 p-2 bg-brand-active hover:opacity-95 disabled:opacity-50 text-white rounded-lg transition-colors cursor-pointer"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
        <div className="mt-2 flex items-center justify-center gap-1.5 text-[10px] font-mono text-ink-2">
          <ShieldAlert className="w-3 h-3 text-brand" />
          <span>As respostas são geradas pelo agente Core com base nos documentos cadastrados na aba Conhecimento.</span>
        </div>
      </form>
    </div>
  );
};
