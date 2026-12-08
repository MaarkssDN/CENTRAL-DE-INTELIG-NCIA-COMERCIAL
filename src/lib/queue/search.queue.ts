export const searchQueue = {
  name: 'search',
  add: async (_name: string, _data?: unknown, _opts?: unknown) => ({ id: `search-${Date.now()}` }),
  close: async () => {},
};

export function createSearchWorker() {
  return { close: async () => {} };
}
