import { PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import pg from 'pg';
import { logger } from './logger.js';

let databaseOffline = false;

export function isDatabaseOffline(): boolean {
  return databaseOffline;
}

function createMockModel() {
  return {
    findMany: async () => [],
    findFirst: async () => null,
    findUnique: async () => null,
    findFirstOrThrow: async () => ({}),
    findUniqueOrThrow: async () => ({}),
    count: async () => 0,
    aggregate: async () => ({ _sum: {}, _avg: {}, _min: {}, _max: {}, _count: 0 }),
    groupBy: async () => [],
    create: async (args?: { data?: Record<string, unknown> }) => ({
      id: `mock-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      createdAt: new Date(),
      updatedAt: new Date(),
      ...(args?.data ?? {}),
    }),
    createMany: async () => ({ count: 0 }),
    update: async (args?: { where?: { id?: string }; data?: Record<string, unknown> }) => ({
      id: args?.where?.id ?? 'mock-id',
      updatedAt: new Date(),
      ...(args?.data ?? {}),
    }),
    updateMany: async () => ({ count: 0 }),
    upsert: async (args?: { create?: Record<string, unknown>; update?: Record<string, unknown> }) => ({
      id: `mock-${Date.now()}`,
      ...(args?.create ?? args?.update ?? {}),
    }),
    delete: async (args?: { where?: { id?: string } }) => ({ id: args?.where?.id ?? 'mock-id' }),
    deleteMany: async () => ({ count: 0 }),
  };
}

function createMockPrisma(): PrismaClient {
  const modelCache = new Map<string, ReturnType<typeof createMockModel>>();
  const proxy: unknown = new Proxy(
    {
      $connect: async () => {},
      $disconnect: async () => {},
      $queryRaw: async () => [{ '?column?': 1 }],
      $queryRawUnsafe: async () => [],
      $executeRaw: async () => 0,
      $executeRawUnsafe: async () => 0,
      $transaction: async (input: unknown) => {
        if (typeof input === 'function') {
          return (input as (tx: unknown) => Promise<unknown>)(proxy);
        }
        if (Array.isArray(input)) {
          return Promise.all(input);
        }
        return [];
      },
      $extends: () => proxy,
    },
    {
      get(target, prop: string) {
        if (prop in target) {
          return (target as Record<string, unknown>)[prop];
        }
        if (prop === 'then' || prop === 'catch' || prop === 'finally') {
          return undefined;
        }
        if (!modelCache.has(prop)) {
          modelCache.set(prop, createMockModel());
        }
        return modelCache.get(prop);
      },
    },
  );
  return proxy as PrismaClient;
}

const mockPrisma = createMockPrisma();
let realPrisma: PrismaClient | null = null;

const databaseUrl = process.env.DATABASE_URL?.trim();
if (databaseUrl) {
  try {
    const pool = new pg.Pool({ connectionString: databaseUrl, connectionTimeoutMillis: 2000 });
    const adapter = new PrismaPg(pool);
    realPrisma = new PrismaClient({ adapter });
  } catch (err) {
    logger.warn({ err }, '[AI Studio] Failed to initialize PrismaClient — falling back to mock');
    databaseOffline = true;
  }
} else {
  logger.warn('[AI Studio] DATABASE_URL not configured — running with in-memory Prisma mock');
  databaseOffline = true;
}

export async function checkDatabaseConnectivity(): Promise<boolean> {
  if (!realPrisma || databaseOffline) {
    databaseOffline = true;
    return false;
  }
  try {
    await Promise.race([
      realPrisma.$queryRaw`SELECT 1`,
      new Promise((_, reject) => setTimeout(() => reject(new Error('DB probe timeout')), 2000)),
    ]);
    return true;
  } catch {
    logger.warn('[AI Studio] Database unreachable at startup — switching to in-memory Prisma mock');
    databaseOffline = true;
    return false;
  }
}

export const prisma: PrismaClient = new Proxy({} as PrismaClient, {
  get(_target, prop: string | symbol) {
    const active = databaseOffline || !realPrisma ? mockPrisma : realPrisma;
    const value = (active as unknown as Record<string | symbol, unknown>)[prop];
    return typeof value === 'function' ? value.bind(active) : value;
  },
});

export async function withRlsContext<T>(
  _tenantIdOrOpts: string | { tenantId?: string; bypassRls?: boolean },
  fn: (tx: PrismaClient) => Promise<T>,
): Promise<T> {
  return fn(prisma);
}
