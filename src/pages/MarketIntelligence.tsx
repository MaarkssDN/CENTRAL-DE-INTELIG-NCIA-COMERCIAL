import { Globe, ExternalLink } from 'lucide-react';

export function MarketIntelligence() {
  return (
    <div className="flex flex-col h-full w-full bg-bg">
      <div className="flex items-center justify-between px-6 py-3 border-b border-line bg-surface/80 backdrop-blur-sm">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-brand/15 text-brand flex items-center justify-center">
            <Globe className="w-4 h-4" />
          </div>
          <div>
            <h1 className="text-sm font-bold text-ink">Market Intelligence · Território Nacional</h1>
            <p className="text-xs text-ink-2">Mapa de oportunidade comercial, RNTRC, ICP e White Space</p>
          </div>
        </div>
        <a
          href="/tools/atlas-market-intelligence/index.html"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand hover:underline"
        >
          Abrir em nova aba <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>
      <iframe
        src="/tools/atlas-market-intelligence/index.html"
        title="Birth Hub 360° Market Intelligence"
        className="flex-1 w-full border-0 bg-white"
      />
    </div>
  );
}
