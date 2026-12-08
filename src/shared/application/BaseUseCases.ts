import type { Repository } from '../domain/Repository.js';

export class BaseUseCases<T, R extends Repository<T>> {
  protected readonly repository: R;

  constructor(repository: R) {
    this.repository = repository;
  }

  async findAll(
    organizationId: string,
    query?: string,
    page: number = 1,
    limit: number = 50,
  ): Promise<{ data: T[]; meta: unknown }> {
    if (!this.repository.findAllWithFilters) {
      throw new Error('findAllWithFilters not implemented on repository');
    }
    return this.repository.findAllWithFilters(organizationId, query, page, limit);
  }

  async findById(organizationId: string, id: string): Promise<T | null> {
    if (!this.repository.findById) {
      throw new Error('findById not implemented on repository');
    }
    return this.repository.findById(organizationId, id);
  }

  async create(organizationId: string, data: Partial<T> | Record<string, unknown>): Promise<T> {
    if (!this.repository.create) {
      throw new Error('create not implemented on repository');
    }
    return this.repository.create(organizationId, data);
  }

  async update(organizationId: string, id: string, data: Partial<T> | Record<string, unknown>): Promise<T> {
    if (!this.repository.update) {
      throw new Error('update not implemented on repository');
    }
    return this.repository.update(organizationId, id, data);
  }

  async delete(organizationId: string, id: string): Promise<T | void> {
    if (!this.repository.delete) {
      throw new Error('delete not implemented on repository');
    }
    return this.repository.delete(organizationId, id);
  }
}
