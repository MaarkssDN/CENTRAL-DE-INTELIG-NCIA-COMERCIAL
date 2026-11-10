import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bot, Zap, MessageSquareWarning, Target, FileText, Settings, X, Send, User } from 'lucide-react';
import { CharacterAvatar } from '../../../components/ui/CharacterAvatar';

type AITool = 'copilot' | 'groq' | 'roleplay' | 'objections' | 'qualification' | 'playbook' | null;

interface Message {
  id: string;
  role: 'user' | 'agent';
  content: string;
}

const QUICK_ACTIONS: Record<string, string[]> = {
  copilot: ['Gerar e-mail frio para Diretoria', 'Sugerir cadência de follow-up', 'Criar pitch elevator de 30s'],
  groq: ['Análise de concorrentes locais', 'Resuma os dados do cliente', 'Melhorar tom de voz do e-mail'],
  objections: ['Tá muito caro', 'Já temos contrato com fornecedor', 'A matriz não deixa trocar', 'Não temos tempo para implantação'],
  qualification: ['Gerar script BANT completo', 'Gerar perguntas SPIN', 'Quais as dores clássicas desse segmento?'],
  playbook: ['Regras de ICP de Logística', 'O que a GR aprova/reprova?', 'Níveis de maturidade do cliente'],
};

export function AIDockWidget() {
  const [activeTool, setActiveTool] = useState<AITool>(null);
  const [isDockExpanded, setIsDockExpanded] = useState(false);

  const [messages, setMessages] = useState<Record<string, Message[]>>({
    copilot: [
      {
        id: '1',
        role: 'agent',
        content: 'Olá! Sou o Core, Copiloto de Vendas do Birth Hub 360°. Envie o contexto do lead e diga o que você precisa.',
      },
    ],
    groq: [
      {
        id: '2',
        role: 'agent',
        content: 'Consulta rápida pronta com Nexus. Para usar conhecimento interno, inclua o trecho do playbook na mensagem.',
      },
    ],
    objections: [{ id: '4', role: 'agent', content: 'Qual objeção você encontrou? ("Tá caro", "Não tenho tempo", etc)' }],
    qualification: [
      {
        id: '5',
        role: 'agent',
        content: 'Informe o segmento ou empresa que você vai ligar e gerarei as melhores perguntas BANT/SPIN.',
      },
    ],
    playbook: [{ id: '6', role: 'agent', content: 'Qual filtro ou processo de playbook você deseja aplicar?' }],
  });

  const [inputs, setInputs] = useState<Record<string, string>>({
    copilot: '',
    groq: '',
    roleplay: '',
    objections: '',
    qualification: '',
    playbook: '',
  });

  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, activeTool]);

  const sendMessage = async (text: string) => {
    if (!activeTool || !text.trim() || isLoading) return;

    const userMsg: Message = { id: Date.now().toString(), role: 'user', content: text };

    setMessages((prev) => ({
      ...prev,
      [activeTool]: [...(prev[activeTool] || []), userMsg],
    }));

    setInputs((prev) => ({ ...prev, [activeTool]: '' }));
    setIsLoading(true);

    try {
      let endpoint = '/api/agent/chat';
      if (activeTool === 'groq') endpoint = '/api/agent/groq';
      if (activeTool === 'roleplay') endpoint = '/api/agent/roleplay';
      if (activeTool === 'qualification') endpoint = '/api/agent/qualification';

      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({
          message: text,
          tool: activeTool,
          history: (messages[activeTool] || []).slice(-10).map((message) => ({
            role: message.role === 'agent' ? 'assistant' : 'user',
            content: message.content,
          })),
        }),
      });
      const data = await res.json();

      const replyText = res.ok && data.success ? data.reply : data.error || 'Não foi possível processar a solicitação.';

      setMessages((prev) => ({
        ...prev,
        [activeTool]: [...(prev[activeTool] || []), { id: Date.now().toString(), role: 'agent', content: replyText }],
      }));
    } catch {
      setMessages((prev) => ({
        ...prev,
        [activeTool]: [
          ...(prev[activeTool] || []),
          { id: Date.now().toString(), role: 'agent', content: 'Não foi possível conectar ao motor de IA. Tente novamente.' },
        ],
      }));
    } finally {
      setIsLoading(false);
    }
  };

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (activeTool && inputs[activeTool]) {
      await sendMessage(inputs[activeTool]);
    }
  };

  const tools = [
    { id: 'copilot', icon: <Bot className="w-5 h-5" />, label: 'Core Copilot', color: 'bg-brand-active' },
    { id: 'groq', icon: <Zap className="w-5 h-5" />, label: 'Nexus IA', color: 'bg-indigo-600' },
    { id: 'objections', icon: <MessageSquareWarning className="w-5 h-5" />, label: 'Objeções · Echo', color: 'bg-rose-600' },
    { id: 'qualification', icon: <Target className="w-5 h-5" />, label: 'Qualificação · Orbit', color: 'bg-emerald-600' },
    { id: 'playbook', icon: <FileText className="w-5 h-5" />, label: 'Playbook · Aria', color: 'bg-sky-600' },
  ];

  const activeToolData = tools.find((t) => t.id === activeTool);

  return (
    <>
      <AnimatePresence>
        {activeTool && activeToolData && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-24 right-6 w-96 h-[500px] max-h-[70vh] bg-surface rounded-2xl shadow-2xl border border-line flex flex-col z-50 overflow-hidden"
          >
            <div className="bg-surface-2 border-b border-line p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <CharacterAvatar character="core" state={isLoading ? 'processing' : 'idle'} size="sm" showHalo={false} />
                <div>
                  <h3 className="font-bold font-display text-sm text-[var(--color-heading-cyan)]">
                    {activeToolData.label}
                  </h3>
                  <p className="text-xs font-mono text-ink-2">Birth Hub 360° · IA Ativa</p>
                </div>
              </div>

              <button
                onClick={() => setActiveTool(null)}
                className="text-ink-2 hover:text-ink transition-colors"
                aria-label="Fechar painel de IA"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages[activeTool]?.map((msg, idx) => (
                <div key={msg.id} className="flex flex-col gap-2">
                  <div className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                    <div className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0">
                      {msg.role === 'user' ? (
                        <div className="w-8 h-8 rounded-full bg-surface-2 border border-line flex items-center justify-center text-ink">
                          <User className="w-4 h-4" />
                        </div>
                      ) : (
                        <CharacterAvatar character="core" state="idle" size="sm" showHalo={false} />
                      )}
                    </div>
                    <div
                      className={`p-3 rounded-2xl max-w-[75%] text-sm ${
                        msg.role === 'user'
                          ? 'bg-brand-active text-white rounded-tr-none'
                          : 'bg-surface-2 text-ink border border-line rounded-tl-none'
                      }`}
                    >
                      {msg.content}
                    </div>
                  </div>
                  {idx === 0 && messages[activeTool].length === 1 && QUICK_ACTIONS[activeTool] && (
                    <div className="flex flex-wrap gap-1.5 mt-2 ml-11">
                      {QUICK_ACTIONS[activeTool].map((action, i) => (
                        <button
                          key={i}
                          onClick={() => sendMessage(action)}
                          className="text-[10px] font-semibold border border-brand/30 text-brand bg-brand/5 hover:bg-brand/15 px-2.5 py-1 rounded-full transition-colors text-left"
                        >
                          {action}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              {isLoading && (
                <div className="flex gap-3">
                  <CharacterAvatar character="core" state="processing" size="sm" showHalo={false} />
                  <div className="p-3 bg-surface-2 border border-line rounded-2xl rounded-tl-none flex items-center gap-1">
                    <span className="w-2 h-2 bg-[#00D4FF] rounded-full animate-bounce" />
                    <span className="w-2 h-2 bg-[#8B7DFF] rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                    <span className="w-2 h-2 bg-[#FF2D9B] rounded-full animate-bounce" style={{ animationDelay: '0.4s' }} />
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            <div className="p-4 bg-surface-2 border-t border-line">
              <form onSubmit={handleSend} className="flex items-center gap-2">
                <input
                  type="text"
                  value={inputs[activeTool] || ''}
                  onChange={(e) => setInputs((prev) => ({ ...prev, [activeTool]: e.target.value }))}
                  placeholder={`Mensagem para ${activeToolData.label}...`}
                  className="flex-1 bg-surface border border-line rounded-xl px-4 py-2.5 text-sm outline-none focus:border-brand transition-colors text-ink"
                />
                <button
                  type="submit"
                  disabled={!inputs[activeTool]?.trim() || isLoading}
                  className="w-10 h-10 bg-brand-active hover:opacity-90 disabled:opacity-50 text-white rounded-xl flex items-center justify-center transition-colors"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex items-end justify-center">
        <motion.div
          animate={{ width: isDockExpanded ? 'auto' : '64px', height: '64px' }}
          className="bg-surface/85 backdrop-blur-xl border border-line rounded-full p-2 flex items-center gap-2 shadow-2xl overflow-hidden transition-all duration-300"
        >
          <AnimatePresence>
            {isDockExpanded && (
              <motion.div
                initial={{ opacity: 0, width: 0 }}
                animate={{ opacity: 1, width: 'auto' }}
                exit={{ opacity: 0, width: 0 }}
                className="flex items-center gap-2 pr-2 overflow-hidden"
              >
                {tools.map((tool) => (
                  <button
                    key={tool.id}
                    onClick={() => setActiveTool(tool.id as AITool)}
                    className={`w-12 h-12 rounded-full flex items-center justify-center text-white transition-all hover:scale-110 active:scale-95 ${tool.color} shadow-lg relative group`}
                  >
                    {tool.icon}
                    <span className="absolute -top-10 scale-0 group-hover:scale-100 transition-transform bg-surface-2 text-ink text-xs font-bold px-3 py-1 rounded-lg whitespace-nowrap shadow-xl border border-line">
                      {tool.label}
                    </span>
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>

          <button
            onClick={() => setIsDockExpanded(!isDockExpanded)}
            className="w-12 h-12 bg-surface-2 border border-line rounded-full flex items-center justify-center text-ink transition-all hover:border-brand shadow-xl shrink-0"
          >
            <motion.div animate={{ rotate: isDockExpanded ? 180 : 0 }}>
              <Settings className="w-6 h-6" />
            </motion.div>
          </button>
        </motion.div>
      </div>
    </>
  );
}
