import { EventEmitter } from 'node:events';

// MOCKED — in-memory Redis + Pub/Sub stub for AI Studio environment (no external Redis server)
const store = new Map<string, string>();
const pubSubBus = new EventEmitter();

function createMockRedisClient() {
  const emitter = new EventEmitter();
  const subscribedChannels = new Set<string>();

  const client = {
    status: 'ready',
    get: async (k: string) => store.get(k) ?? null,
    set: async (k: string, v: string, ...args: unknown[]) => {
      const hasNx = args.some((a) => String(a).toUpperCase() === 'NX');
      if (hasNx && store.has(k)) {
        return null;
      }
      store.set(k, v);
      return 'OK';
    },
    setex: async (k: string, _ttl: number, v: string) => {
      store.set(k, v);
      return 'OK';
    },
    del: async (...keys: string[]) => {
      let removed = 0;
      for (const k of keys) {
        if (store.delete(k)) removed++;
      }
      return removed;
    },
    exists: async (k: string) => (store.has(k) ? 1 : 0),
    expire: async (_k: string, _seconds: number) => 1,
    keys: async (pattern: string) => {
      const prefix = pattern.replace(/\*$/, '');
      return Array.from(store.keys()).filter((k) => k.startsWith(prefix));
    },
    incr: async (k: string) => {
      const n = Number(store.get(k) || 0) + 1;
      store.set(k, String(n));
      return n;
    },
    subscribe: async (channel: string) => {
      if (!subscribedChannels.has(channel)) {
        subscribedChannels.add(channel);
        pubSubBus.on(channel, (message: string) => {
          emitter.emit('message', channel, message);
        });
      }
      return subscribedChannels.size;
    },
    publish: async (channel: string, message: string) => {
      pubSubBus.emit(channel, message);
      return pubSubBus.listenerCount(channel);
    },
    duplicate: () => createMockRedisClient(),
    on: (event: string, listener: (...args: any[]) => void) => {
      emitter.on(event, listener);
      return client;
    },
    off: (event: string, listener: (...args: any[]) => void) => {
      emitter.off(event, listener);
      return client;
    },
    call: async (..._args: unknown[]) => 0,
    quit: async () => 'OK',
    disconnect: () => {},
  };

  return client;
}

const sharedClient = createMockRedisClient();

export const queuesEnabled = false;
export const connection = sharedClient;
export const rateLimiterConnection = sharedClient;
export const cacheConnection = sharedClient;
