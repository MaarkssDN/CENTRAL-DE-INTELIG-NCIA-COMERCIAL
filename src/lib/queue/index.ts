interface MockQueue {
  name: string;
  add: (name: string, data?: unknown, opts?: unknown) => Promise<{ id: string }>;
  close: () => Promise<void>;
}

interface MockWorker {
  close: () => Promise<void>;
}

export const leadsQueue: MockQueue = {
  name: 'leads',
  add: async (_name, _data) => ({ id: `job-${Date.now()}` }),
  close: async () => {},
};

export function createLeadsWorker(): MockWorker {
  return { close: async () => {} };
}
