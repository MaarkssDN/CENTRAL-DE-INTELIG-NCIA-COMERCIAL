export const agentQueue = {
  name: 'agent',
  add: async (_name: string, _data?: unknown, _opts?: unknown) => ({ id: `agent-${Date.now()}` }),
  close: async () => {},
};

export function createAgentWorker() {
  return { close: async () => {} };
}

export async function enqueueSdrOutboundDraft(_payload: Record<string, unknown>) {
  return { queued: false, id: `draft-${Date.now()}` };
}
