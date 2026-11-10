import { Worker, Queue } from 'bullmq';
import { prisma } from '../../../lib/prisma.js';
import { logger } from '../../../lib/logger.js';
import { connection } from '../../../lib/queue/redis.js';
import { analyticsService } from '../../analytics/analytics.service.js';

export const WEEKLY_PDF_QUEUE_NAME = 'weekly-pdf-report-queue';

export function createWeeklyPdfReportWorker() {
    const worker = new Worker(WEEKLY_PDF_QUEUE_NAME, async (job) => {
        logger.info('Iniciando job de relatorio semanal PDF para diretoria');
        
        try {
            // Em uma arquitetura multitenant real, faríamos um loop por todas as orgs ativas.
            // Para simplificar, vamos pegar a primeira org que possui leads:
            const firstLead = await prisma.lead.findFirst({ select: { organizationId: true } });
            if (!firstLead || !firstLead.organizationId) {
                return { status: 'Sem leads/org para relatorio' };
            }

            const orgId = firstLead.organizationId;
            const dashData = await analyticsService.dashboard(orgId, 1); // Último mês

            const htmlContent = `
                <!DOCTYPE html>
                <html>
                <head>
                    <meta charset="utf-8">
                    <title>Birth Hub 360° — Relatório Semanal de Vendas</title>
                    <style>
                        body { font-family: 'Inter', -apple-system, sans-serif; background: #0D0D0D; color: #F0F4F8; padding: 32px; }
                        h1 { font-family: 'Sora', sans-serif; color: #00D4FF; font-size: 24px; margin-bottom: 8px; }
                        h2 { font-family: 'Sora', sans-serif; color: #FF2D9B; font-size: 18px; margin-top: 24px; }
                        ul { list-style: none; padding: 0; }
                        li { padding: 6px 0; border-bottom: 1px solid #22222E; font-size: 14px; }
                        .kpi { font-family: 'IBM Plex Mono', monospace; font-weight: bold; color: #FFC107; }
                        .badge { font-size: 11px; font-weight: bold; background: rgba(0,212,255,0.15); color: #00D4FF; padding: 2px 8px; border-radius: 9999px; }
                    </style>
                </head>
                <body>
                    <span class="badge">Birth Hub 360° • Revenue Intelligence OS</span>
                    <h1>Relatório Semanal de Vendas</h1>
                    <h2>Visão Geral</h2>
                    <ul>
                        <li>Novos Leads: <span class="kpi">${dashData.overview.totalLeads}</span></li>
                        <li>Convertidos: <span class="kpi">${dashData.overview.closedThisMonth}</span></li>
                        <li>Perdidos: <span class="kpi">${dashData.overview.lostThisMonth}</span></li>
                        <li>Taxa de Conversão: <span class="kpi">${dashData.overview.conversionRate.toFixed(2)}%</span></li>
                        <li>TMQ (Dias): <span class="kpi">${dashData.tmqMetric ? dashData.tmqMetric.toFixed(2) : 'N/A'}</span></li>
                    </ul>
                    <h2>Performance de Agentes</h2>
                    <ul>
                        ${dashData.performanceReport.slice(0, 5).map((a: any) => `<li><strong>${a.agent}</strong> (${a.isAi ? 'Agente Sintético' : 'Humano'}): <span class="kpi">${a.leadsQualified}</span> Qualificados</li>`).join('')}
                    </ul>
                </body>
                </html>
            `;

            // Num ambiente de produção, faríamos:
            // const pdfBuffer = await pdfGenerator.generatePdfFromHtml(htmlContent);
            // await mailer.sendPdf(pdfBuffer, 'diretoria@empresa.com');

            logger.info({ 
                htmlPreview: htmlContent.slice(0, 150) + '...'
            }, 'Relatório Semanal PDF gerado (Stub)');

            return { status: 'success', orgId };
        } catch (err) {
            logger.error({ err }, 'Falha na geração do relatorio semanal PDF');
            throw err;
        }
    }, {
        connection: connection as any,
        concurrency: 1
    });

    worker.on('failed', (job, err) => {
        logger.error({ err, jobId: job?.id }, 'Weekly PDF worker job falhou');
    });

    worker.on('error', (err) => {
        logger.warn({ message: err.message }, 'WeeklyPdf worker error suppressed (Redis offline)');
    });

    return worker;
}

export async function scheduleWeeklyPdfReportJob() {
    const queue = new Queue(WEEKLY_PDF_QUEUE_NAME, {
        connection: connection as any
    });
    
    // Roda sexta-feira 20:00 (0 20 * * 5)
    await queue.add('weekly-pdf', {}, {
        repeat: {
            pattern: '0 20 * * 5'
        }
    });
    
    logger.info('Weekly PDF Report job scheduled (cron: 0 20 * * 5)');
}
