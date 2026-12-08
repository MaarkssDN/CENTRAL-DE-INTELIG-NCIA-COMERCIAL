import { useCallback, useEffect, useRef, useState } from 'react';
import { ExternalLink, FileDown, Check, Loader2 } from 'lucide-react';
import { NavMarketIntelIcon } from '../components/icons/PremiumIcons';
import { exportTerritoryRoiPdf, type TerritoryPdfPayload } from '../lib/territoryPdfExport';

export function MarketIntelligence() {
  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const [exportStatus, setExportStatus] = useState<'idle' | 'exporting' | 'done' | 'error'>('idle');
  const [exportMessage, setExportMessage] = useState<string | null>(null);

  const runPdfExport = useCallback((payload: TerritoryPdfPayload) => {
    try {
      setExportStatus('exporting');
      const filename = exportTerritoryRoiPdf(payload);
      setExportStatus('done');
      setExportMessage(`PDF exportado: ${filename}`);
      window.setTimeout(() => {
        setExportStatus('idle');
        setExportMessage(null);
      }, 3200);
    } catch (err) {
      console.error('[MarketIntelligence] Falha ao exportar PDF:', err);
      setExportStatus('error');
      setExportMessage('Não foi possível gerar o PDF.');
      window.setTimeout(() => {
        setExportStatus('idle');
        setExportMessage(null);
      }, 3200);
    }
  }, []);

  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      if (event.origin !== window.location.origin) return;
      const msg = event.data as { type?: string; payload?: TerritoryPdfPayload } | null;
      if (!msg || typeof msg !== 'object') return;
      if (
        (msg.type === 'ATLAS_EXPORT_TERRITORY_PDF' || msg.type === 'ATLAS_PDF_SNAPSHOT_RESPONSE') &&
        msg.payload
      ) {
        runPdfExport(msg.payload);
      }
    };
    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, [runPdfExport]);

  const handleHeaderExportClick = () => {
    const targetWindow = iframeRef.current?.contentWindow;
    if (!targetWindow) {
      setExportStatus('error');
      setExportMessage('Aguarde o mapa carregar para exportar.');
      window.setTimeout(() => {
        setExportStatus('idle');
        setExportMessage(null);
      }, 2600);
      return;
    }
    setExportStatus('exporting');
    targetWindow.postMessage({ type: 'ATLAS_REQUEST_PDF_SNAPSHOT' }, window.location.origin);
  };

  return (
    <div className="flex flex-col h-full w-full bg-bg">
      <div className="flex items-center justify-between gap-4 px-6 py-3 border-b border-line bg-surface/90 backdrop-blur-sm">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-9 h-9 rounded-lg bg-brand/15 text-brand flex items-center justify-center shrink-0 border border-brand/25">
            <NavMarketIntelIcon size={20} />
          </div>
          <div className="min-w-0">
            <h1 className="text-sm font-bold text-[var(--color-title)] truncate">
              Market Intelligence · Território Nacional
            </h1>
            <p data-subtitle="true" className="text-xs text-[var(--color-subtitle)] truncate">
              {exportMessage ?? 'Mapa de oportunidade comercial, territórios de ataque, RNTRC, ICP e ROI'}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={handleHeaderExportClick}
            disabled={exportStatus === 'exporting'}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-bold bg-[#E76F51] text-[#FEF8E8] hover:bg-[#d65f42] transition-colors shadow-xs cursor-pointer disabled:opacity-60 whitespace-nowrap shrink-0"
          >
            {exportStatus === 'exporting' ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
            ) : exportStatus === 'done' ? (
              <Check className="w-3.5 h-3.5" />
            ) : (
              <FileDown className="w-3.5 h-3.5" />
            )}
            {exportStatus === 'exporting'
              ? 'Gerando PDF...'
              : exportStatus === 'done'
                ? 'PDF exportado'
                : 'Exportar PDF · Território & ROI'}
          </button>
          <a
            href="/tools/atlas-market-intelligence/index.html"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand hover:underline whitespace-nowrap shrink-0"
          >
            Abrir em nova aba <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
      <iframe
        ref={iframeRef}
        src="/tools/atlas-market-intelligence/index.html"
        title="Birth Hub 360° Market Intelligence"
        className="flex-1 w-full border-0 bg-bg"
      />
    </div>
  );
}
