class DIContainer {
  private readonly instances = new Map<string, unknown>();

  register<T>(token: string, instance: T): void {
    this.instances.set(token, instance);
  }

  resolve<T>(token: string): T {
    if (!this.instances.has(token)) {
      throw new Error(`DI token not registered: ${token}`);
    }
    return this.instances.get(token) as T;
  }

  has(token: string): boolean {
    return this.instances.has(token);
  }
}

export const container = new DIContainer();
