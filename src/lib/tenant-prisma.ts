import { prisma } from './prisma.js';

export function getTenantPrisma(_organizationId: string) {
  return prisma;
}
