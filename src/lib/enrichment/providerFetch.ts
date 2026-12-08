import { fetchWithTimeout } from '../http.js';

export interface ProviderFetchOptions {
  retries?: number;
  timeoutMs?: number;
  providerName?: string;
  baseDelayMs?: number;
}

export async function fetchWithProviderRetry(
  url: string,
  init: RequestInit = {},
  options: ProviderFetchOptions = {},
): Promise<Response> {
  const retries = options.retries ?? 1;
  const timeoutMs = options.timeoutMs ?? 8000;
  const baseDelayMs = options.baseDelayMs ?? 300;
  let lastError: unknown;

  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      const response = await fetchWithTimeout(url, init, timeoutMs);
      if ((response.status === 429 || response.status >= 500) && attempt < retries) {
        const delay = baseDelayMs * Math.pow(2, attempt) + Math.floor(Math.random() * 100);
        await new Promise((r) => setTimeout(r, delay));
        continue;
      }
      return response;
    } catch (err) {
      lastError = err;
      if (attempt < retries) {
        const delay = baseDelayMs * Math.pow(2, attempt);
        await new Promise((r) => setTimeout(r, delay));
        continue;
      }
    }
  }
  throw lastError instanceof Error ? lastError : new Error(`${options.providerName || 'Provider'} request failed`);
}
