export function registerProcessGuards(): void {
  process.on('unhandledRejection', (reason) => {
    const msg = reason instanceof Error ? reason.message : String(reason);
    if (msg.includes('Connection is closed') || msg.includes('ECONNREFUSED')) {
      return;
    }
    console.warn('[process-guard] Unhandled rejection:', msg);
  });

  process.on('uncaughtException', (err) => {
    if (err?.message?.includes('ECONNREFUSED') || err?.message?.includes('Connection is closed')) {
      return;
    }
    console.error('[process-guard] Uncaught exception:', err);
  });
}
