export const enrichmentQueue = {
  name: 'enrichment',
  add: async (_name: string, _data?: unknown, _opts?: unknown) => ({ id: `enrich-${Date.now()}` }),
  close: async () => {},
};

export function createEnrichmentWorker() {
  return { close: async () => {} };
}
