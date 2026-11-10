import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldAlert, Loader2, Send, Square, CheckCircle2, Sparkles } from 'lucide-react';
import { useBrandAccent } from '../../../hooks/useBrandAccent';
import { SWARM_BRAND } from '../agents/swarm.constants';
import { clientLogger } from '../../../lib/clientLogger';
import { CharacterAvatar } from '@/components/ui/CharacterAvatar';
import type { CharacterId } from '@/lib/characters';

type SwarmAgent = 'supervisor' | 'sdr' | 'bdr' | 'closer' | 'crm' | 'ops';
type SwarmEventType = 'routing' | 'agent_result' | 'agent_error' | 'final';

interface SwarmEvent {
    type: SwarmEventType;
    agent: SwarmAgent;
    content: string;
    step: number;
    reasoning?: string;
    nextAgent?: 'sdr' | 'bdr' | 'closer' | 'crm' | 'ops';
}

interface SwarmMessage {
    id: string;
    agent: SwarmAgent;
    text: string;
    timestamp: Date;
    status: 'thinking' | 'done' | 'error';
    kind: 'routing' | 'result' | 'final';
    step: number;
}

const MISSION_SUGGESTIONS = [
    'Acabei de importar um lead da empresa "TransLogística Express" (frota de 50 caminhões, faturamento alto). Qualifique o risco, avalie o fit outbound e sugira a próxima ação.',
    'Analise os negócios em risco no funil desta semana e recomende os próximos passos para cada um.',
    'Preciso de uma linha de abordagem fria para um lead do segmento logístico que ainda não respondeu.',
    'Temos uma proposta enviada e o comprador levantou objeção de preço. Monte a estratégia de fechamento sem sacrificar margem.',
];

function createId() {
    return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

export function SwarmDashboard() {
    const accent = useBrandAccent();
    const [mission, setMission] = useState('');
    const [leadId, setLeadId] = useState('');
    const [isExecuting, setIsExecuting] = useState(false);
    const [messages, setMessages] = useState<SwarmMessage[]>([]);
    const [activeStep, setActiveStep] = useState(0);
    const [engagedAgents, setEngagedAgents] = useState<Set<SwarmAgent>>(new Set());
    const [startedAt, setStartedAt] = useState<number | null>(null);
    const [elapsedMs, setElapsedMs] = useState(0);

    const abortRef = useRef<AbortController | null>(null);
    const scrollRef = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
    }, [messages]);

    useEffect(() => {
        if (!isExecuting || !startedAt) return;
        const interval = window.setInterval(() => setElapsedMs(Date.now() - startedAt), 200);
        return () => window.clearInterval(interval);
    }, [isExecuting, startedAt]);

    const stopMission = () => {
        abortRef.current?.abort();
    };

    const resolvePendingThinking = (text: string) => {
        setMessages(prev => prev.map(m => (m.status === 'thinking' ? { ...m, status: 'error', text } : m)));
    };

    const parseSseErrorMessage = (dataStr: string): string => {
        try {
            const parsed = JSON.parse(dataStr);
            return typeof parsed === 'string' ? parsed : JSON.stringify(parsed);
        } catch {
            return dataStr;
        }
    };

    const runSimulation = async (overrideMission?: string) => {
        const missionText = (overrideMission ?? mission).trim();
        if (!missionText) return;

        setIsExecuting(true);
        setActiveStep(0);
        setEngagedAgents(new Set());
        setStartedAt(Date.now());
        setElapsedMs(0);
        setMessages([{
            id: 'routing-boot',
            agent: 'supervisor',
            text: 'Analisando a missão e escolhendo o primeiro especialista...',
            timestamp: new Date(),
            status: 'thinking',
            kind: 'routing',
            step: 0,
        }]);

        const controller = new AbortController();
        abortRef.current = controller;

        try {
            const token = localStorage.getItem('token');
            const response = await fetch('/api/agent/swarm/stream', {
                method: 'POST',
                credentials: 'include',
                signal: controller.signal,
                headers: {
                    'Content-Type': 'application/json',
                    ...(token ? { 'Authorization': `Bearer ${token}` } : {})
                },
                body: JSON.stringify({ mission: missionText, leadId: leadId.trim() || undefined })
            });

            if (!response.ok) {
                throw new Error('Falha ao iniciar streaming');
            }

            const reader = response.body?.getReader();
            if (!reader) throw new Error('Stream não suportado');

            const decoder = new TextDecoder('utf-8');
            let buffer = '';
            let streamErrored = false;

            while (true) {
                const { value, done } = await reader.read();
                if (done) break;
                if (!value) continue;

                buffer += decoder.decode(value, { stream: true });
                const frames = buffer.split('\n\n');
                buffer = frames.pop() || '';

                for (const frame of frames) {
                    if (!frame.trim()) continue;

                    let eventName = 'message';
                    let dataStr = '';
                    for (const line of frame.split('\n')) {
                        if (line.startsWith('event: ')) eventName = line.slice(7).trim();
                        else if (line.startsWith('data: ')) dataStr += line.slice(6);
                    }
                    if (!dataStr) continue;

                    if (eventName === 'error') {
                        streamErrored = true;
                        const message = parseSseErrorMessage(dataStr);
                        resolvePendingThinking('Interrompido por um erro no enxame.');
                        setMessages(prev => [
                            ...prev,
                            {
                                id: createId(),
                                agent: 'supervisor',
                                text: `O enxame foi interrompido: ${message}`,
                                timestamp: new Date(),
                                status: 'error',
                                kind: 'routing',
                                step: activeStep,
                            }
                        ]);
                        continue;
                    }

                    if (eventName === 'end' || dataStr === '{}') continue;

                    try {
                        const event = JSON.parse(dataStr) as SwarmEvent;
                        applyEvent(event);
                    } catch (e) {
                        clientLogger.error({ err: e }, 'Erro ao fazer parse SSE data');
                    }
                }
            }

            if (!streamErrored) resolvePendingThinking('Sem resposta deste agente — a conexão foi encerrada antes da conclusão.');

            setIsExecuting(false);
        } catch (error) {
            if ((error as Error).name === 'AbortError') {
                resolvePendingThinking('Cancelado pelo usuário.');
                setMessages(prev => [
                    ...prev,
                    {
                        id: createId(),
                        agent: 'supervisor',
                        text: 'Missão cancelada pelo usuário.',
                        timestamp: new Date(),
                        status: 'error',
                        kind: 'routing',
                        step: activeStep,
                    }
                ]);
            } else {
                clientLogger.error({ err: error }, 'Falha ao executar Enxame via Stream');
                resolvePendingThinking('Falha de comunicação com o enxame.');
                setMessages(prev => [
                    ...prev,
                    {
                        id: createId(),
                        agent: 'supervisor',
                        text: 'O Swarm não conseguiu se comunicar com os agentes. Tente novamente em instantes.',
                        timestamp: new Date(),
                        status: 'error',
                        kind: 'routing',
                        step: activeStep,
                    }
                ]);
            }
            setIsExecuting(false);
        } finally {
            abortRef.current = null;
        }
    };

    const applyEvent = (event: SwarmEvent) => {
        setActiveStep(event.step);

        setMessages(prev => prev.map(m => (m.id === 'routing-boot' && m.status === 'thinking' ? { ...m, status: 'done' } : m)));

        if (event.type === 'routing') {
            setMessages(prev => [
                ...prev,
                {
                    id: createId(),
                    agent: 'supervisor',
                    text: event.content,
                    timestamp: new Date(),
                    status: 'done',
                    kind: 'routing',
                    step: event.step,
                }
            ]);

            if (event.nextAgent) {
                const target = event.nextAgent;
                setEngagedAgents(prev => new Set(prev).add(target));
                setMessages(prev => [
                    ...prev,
                    {
                        id: `thinking-${target}-${event.step}`,
                        agent: target,
                        text: '',
                        timestamp: new Date(),
                        status: 'thinking',
                        kind: 'result',
                        step: event.step,
                    }
                ]);
            }
            return;
        }

        if (event.type === 'agent_result' || event.type === 'agent_error') {
            const thinkingId = `thinking-${event.agent}-${event.step}`;
            setMessages(prev => {
                const idx = prev.findIndex(m => m.id === thinkingId);
                const updated: SwarmMessage = {
                    id: thinkingId,
                    agent: event.agent,
                    text: event.content,
                    timestamp: new Date(),
                    status: event.type === 'agent_error' ? 'error' : 'done',
                    kind: 'result',
                    step: event.step,
                };
                if (idx === -1) return [...prev, updated];
                const next = [...prev];
                next[idx] = updated;
                return next;
            });
            return;
        }

        if (event.type === 'final') {
            setMessages(prev => [
                ...prev,
                {
                    id: createId(),
                    agent: 'supervisor',
                    text: event.content,
                    timestamp: new Date(),
                    status: 'done',
                    kind: 'final',
                    step: event.step,
                }
            ]);
        }
    };

    const getAgentCharacter = (agent: string): CharacterId => {
        switch (agent) {
            case 'supervisor': return 'core';
            case 'sdr': return 'nexus';
            case 'bdr': return 'aria';
            case 'closer': return 'vanguard';
            case 'crm': return 'orbit';
            case 'ops': return 'spark';
            default: return 'core';
        }
    };

    const getAgentName = (agent: string) => {
        switch (agent) {
            case 'supervisor': return 'Core • Supervisor (Orquestrador)';
            case 'sdr': return 'Nexus • SDR Autônomo';
            case 'bdr': return 'Aria • BDR (Outbound)';
            case 'closer': return 'Vanguard • Closer Autônomo';
            case 'crm': return 'Orbit • Gestor de CRM';
            case 'ops': return 'Spark • Agente de Operações';
            default: return 'Core • Agente';
        }
    };

    const getAgentBg = (agent: string, status: SwarmMessage['status']) => {
        if (status === 'error') return 'bg-danger/10 border-danger/30 text-danger';
        switch (agent) {
            case 'supervisor': return 'bg-[#8B7DFF]/[0.08] border-[#8B7DFF]/25 text-[#8B7DFF]';
            case 'sdr': return 'bg-[#00D4FF]/[0.08] border-[#00D4FF]/25 text-[#00D4FF]';
            case 'bdr': return 'bg-[#FF2D9B]/[0.08] border-[#FF2D9B]/25 text-[#FF2D9B]';
            case 'closer': return 'bg-[#FFC107]/[0.08] border-[#FFC107]/25 text-[#FFC107]';
            case 'crm': return 'bg-[#00D4FF]/[0.08] border-[#00D4FF]/25 text-[#00D4FF]';
            case 'ops': return 'bg-[#FFC107]/[0.08] border-[#FFC107]/25 text-[#FFC107]';
            default: return 'bg-white/5 border-white/10 text-slate-200';
        }
    };

    const pipelineAgents: { key: SwarmAgent; label: string; character: CharacterId }[] = [
        { key: 'sdr', label: 'NEXUS • SDR', character: 'nexus' },
        { key: 'bdr', label: 'ARIA • BDR', character: 'aria' },
        { key: 'closer', label: 'VANGUARD • CLOSER', character: 'vanguard' },
        { key: 'crm', label: 'ORBIT • CRM', character: 'orbit' },
        { key: 'ops', label: 'SPARK • OPS', character: 'spark' },
    ];

    return (
        <div className="flex flex-col h-[750px] bg-[#0D0D0D] rounded-3xl border border-[#22222E] overflow-hidden shadow-2xl relative">
            {/* Efeitos Glow Premium de Fundo */}
            <div className={`absolute top-[-10%] left-[-10%] w-[50%] h-[50%] ${accent.blobA} rounded-full blur-[120px] pointer-events-none`} />
            <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-[#FF2D9B]/10 rounded-full blur-[120px] pointer-events-none" />

            {/* Cabeçalho */}
            <div className="px-8 py-6 border-b border-[#22222E] bg-[#14141A]/90 backdrop-blur-xl flex items-center justify-between z-10 gap-4 flex-wrap">
                <div className="flex items-center gap-4">
                    <CharacterAvatar character="core" size="lg" state={isExecuting ? 'processing' : 'idle'} />
                    <div>
                        <h2 className="text-xl text-[#00D4FF] font-black tracking-tight font-display">{SWARM_BRAND} Swarm</h2>
                        <p className="text-gray-400 text-sm mt-0.5 font-medium">Orquestração Autônoma de Agentes Comerciais (Core, Nexus, Aria, Vanguard, Orbit e Spark)</p>
                    </div>
                </div>

                <div className="flex items-center gap-3">
                    {isExecuting && (
                        <div className="hidden md:flex items-center gap-2 mr-2">
                            {pipelineAgents.map((p) => (
                                <div
                                    key={p.key}
                                    className={`px-2.5 py-1 rounded-lg text-[10px] font-mono font-bold uppercase tracking-widest border transition-all flex items-center gap-1.5 ${
                                        engagedAgents.has(p.key)
                                            ? getAgentBg(p.key, 'done')
                                            : 'bg-white/5 border-white/10 text-gray-500'
                                    }`}
                                >
                                    <CharacterAvatar character={p.character} size="xs" state={engagedAgents.has(p.key) ? 'processing' : 'idle'} showStatusDot={false} />
                                    {p.label}
                                </div>
                            ))}
                            <span className="text-gray-500 text-[10px] font-mono font-bold uppercase tracking-widest ml-1">
                                {(elapsedMs / 1000).toFixed(1)}s
                            </span>
                        </div>
                    )}
                    <span className="flex h-3 w-3 relative">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-success opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-3 w-3 bg-success"></span>
                    </span>
                    <span className="text-xs font-mono font-bold text-success uppercase tracking-widest">Enxame Online</span>
                </div>
            </div>

            {/* Área de Mensagens (Chat) */}
            <div ref={scrollRef} className="flex-1 overflow-y-auto p-8 space-y-6 custom-scrollbar z-10">
                {messages.length === 0 && !isExecuting && (
                    <div className="h-full flex flex-col items-center justify-center text-center opacity-95">
                        <div className="mb-6">
                            <CharacterAvatar character="core" size="xl" state="idle" />
                        </div>
                        <h3 className="text-[#8B7DFF] text-lg font-bold mb-2 font-display">Aguardando Missão</h3>
                        <p className="text-gray-400 text-sm max-w-sm mb-6">Descreva o que os agentes devem fazer e o enxame Birth Hub 360° se organizará automaticamente para executar.</p>

                        <div className="flex flex-col gap-2 max-w-lg w-full">
                            {MISSION_SUGGESTIONS.map((suggestion) => (
                                <button
                                    key={suggestion}
                                    onClick={() => setMission(suggestion)}
                                    className={`text-left text-xs text-gray-300 bg-[#14141A] border border-[#22222E] rounded-xl px-4 py-3 ${accent.hoverBorder} hover:bg-[#1C1C26] transition-colors`}
                                >
                                    {suggestion}
                                </button>
                            ))}
                        </div>
                    </div>
                )}

                <AnimatePresence initial={false}>
                    {messages.map((msg) => {
                        if (msg.kind === 'routing') {
                            return (
                                <motion.div
                                    key={msg.id}
                                    initial={{ opacity: 0, y: 8 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="flex items-center gap-2 text-[11px] font-mono font-bold uppercase tracking-widest text-gray-500 ml-2"
                                >
                                    {msg.status === 'thinking'
                                        ? <Loader2 size={12} className={`animate-spin ${accent.text}`} />
                                        : <ShieldAlert size={12} className={accent.text} />}
                                    <span className={msg.status === 'error' ? 'text-danger' : ''}>{msg.text}</span>
                                </motion.div>
                            );
                        }

                        if (msg.kind === 'final') {
                            return (
                                <motion.div
                                    key={msg.id}
                                    initial={{ opacity: 0, y: 15, scale: 0.98 }}
                                    animate={{ opacity: 1, y: 0, scale: 1 }}
                                    className="mr-0"
                                >
                                    <div className={`p-6 rounded-2xl border-2 backdrop-blur-xl shadow-lg ${accent.borderSoft} bg-gradient-to-br from-white/[0.06] to-white/[0.01]`}>
                                        <div className="flex items-center gap-2 mb-3">
                                            <CheckCircle2 size={18} className={accent.text} />
                                            <span className="font-black text-sm tracking-wide text-[#00D4FF] uppercase font-display">Síntese Final do Enxame</span>
                                        </div>
                                        <p className="text-slate-100 text-[15px] leading-relaxed font-medium whitespace-pre-wrap">
                                            {msg.text}
                                        </p>
                                    </div>
                                </motion.div>
                            );
                        }

                        return (
                            <motion.div
                                key={msg.id}
                                initial={{ opacity: 0, y: 15, scale: 0.98 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                className={`flex gap-4 ${msg.agent === 'supervisor' ? 'ml-0 mr-12' : 'ml-12 mr-0'}`}
                            >
                                <div className="shrink-0">
                                    <CharacterAvatar
                                        character={getAgentCharacter(msg.agent)}
                                        size="md"
                                        state={msg.status === 'thinking' ? 'processing' : msg.status === 'error' ? 'error' : 'speaking'}
                                    />
                                </div>
                                <div className={`p-5 rounded-2xl border backdrop-blur-xl shadow-lg flex-1 ${getAgentBg(msg.agent, msg.status)}`}>
                                    <div className="flex items-center justify-between mb-2">
                                        <span className="font-bold text-sm tracking-wide font-display">{getAgentName(msg.agent)}</span>
                                        <span className="text-white/40 text-[10px] uppercase font-mono font-bold tracking-widest">{msg.timestamp.toLocaleTimeString()}</span>
                                    </div>
                                    {msg.status === 'thinking' ? (
                                        <div className="flex items-center gap-2 text-white/50 text-sm font-medium">
                                            <Loader2 size={14} className="animate-spin" /> Processando...
                                        </div>
                                    ) : (
                                        <p className="text-slate-100 text-[15px] leading-relaxed font-medium whitespace-pre-wrap">
                                            {msg.text}
                                        </p>
                                    )}
                                </div>
                            </motion.div>
                        );
                    })}
                </AnimatePresence>
            </div>

            {/* Input Footer */}
            <div className="p-6 bg-[#14141A]/95 border-t border-[#22222E] backdrop-blur-2xl relative z-50">
                <div className="relative max-w-4xl mx-auto mb-3">
                    <input
                        type="text"
                        value={leadId}
                        onChange={(e) => setLeadId(e.target.value)}
                        placeholder="Lead ID (opcional) — necessário para o Agente SDR qualificar um lead real do CRM"
                        className="w-full bg-[#1C1C26] border border-[#22222E] rounded-xl px-4 py-2.5 text-slate-200 text-[13px] font-medium focus:outline-none focus:ring-1 focus:border-[#00D4FF] transition-all placeholder:text-gray-500 pointer-events-auto"
                        disabled={isExecuting}
                    />
                </div>
                <div className="relative max-w-4xl mx-auto">
                    <input
                        type="text"
                        value={mission}
                        onChange={(e) => setMission(e.target.value)}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter' && !isExecuting && mission.trim()) runSimulation();
                        }}
                        placeholder="O que você deseja que o Swarm faça? (Clique aqui para digitar)"
                        className="w-full bg-[#1C1C26] border border-[#2E2E3E] rounded-2xl pl-6 pr-20 py-5 text-slate-100 text-[16px] font-medium focus:outline-none focus:ring-1 focus:border-[#00D4FF] focus:ring-[#00D4FF]/50 transition-all placeholder:text-gray-400 shadow-inner relative z-50 pointer-events-auto"
                        disabled={isExecuting}
                    />
                    {isExecuting ? (
                        <button
                            onClick={stopMission}
                            className="absolute right-3 top-1/2 -translate-y-1/2 w-12 h-12 bg-danger/90 hover:bg-danger hover:scale-105 rounded-xl flex items-center justify-center text-white transition-all shadow-lg z-50 pointer-events-auto"
                            title="Cancelar missão"
                        >
                            <Square size={16} fill="currentColor" />
                        </button>
                    ) : (
                        <button
                            onClick={() => runSimulation()}
                            disabled={!mission.trim()}
                            className={`absolute right-3 top-1/2 -translate-y-1/2 w-12 h-12 bg-gradient-to-r ${accent.gradient} hover:scale-105 disabled:opacity-50 disabled:hover:scale-100 disabled:cursor-not-allowed rounded-xl flex items-center justify-center text-white transition-all shadow-lg z-50 pointer-events-auto`}
                        >
                            <Send size={20} className="ml-1" />
                        </button>
                    )}
                </div>
                <p className="text-center text-gray-500 text-xs mt-4 font-mono font-bold uppercase tracking-widest flex items-center justify-center gap-1.5">
                    {isExecuting ? (
                        <>
                            <Sparkles size={12} className={accent.text} />
                            Enxame em ação · etapa {activeStep}
                        </>
                    ) : (
                        <>Pressione <kbd className="font-mono bg-white/10 px-1.5 py-0.5 rounded text-gray-300 mx-1 border border-white/10">Enter</kbd> para enviar a missão</>
                    )}
                </p>
            </div>
        </div>
    );
}
