export interface Repository<T> {
  findAllWithFilters?(
    organizationId: string,
    query?: string,
    page?: number,
    limit?: number,
    ...rest: unknown[]
  ): Promise<{ data: T[]; meta: unknown }>;
  findById?(organizationId: string, id: string): Promise<T | null>;
  create?(organizationId: string, data: Partial<T> | Record<string, unknown>): Promise<T>;
  update?(organizationId: string, id: string, data: Partial<T> | Record<string, unknown>): Promise<T>;
  delete?(organizationId: string, id: string): Promise<T | void>;
}
