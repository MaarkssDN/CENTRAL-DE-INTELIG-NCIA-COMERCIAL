import { isIP } from 'net';
import type { Request } from 'express';

/**
 * Extracts a validated client IP from the rightmost RFC 7239 `Forwarded` entry
 * (the hop appended by the single trusted reverse proxy).
 */
export function parseForwardedForIp(forwardedHeader: string | string[] | undefined): string | null {
  if (!forwardedHeader) return null;
  const raw = Array.isArray(forwardedHeader) ? forwardedHeader.join(', ') : forwardedHeader;
  const entries = raw.split(',').map((part) => part.trim()).filter(Boolean);
  if (entries.length === 0) return null;

  const rightmost = entries[entries.length - 1];
  const directives = rightmost.split(';');
  for (const directive of directives) {
    const match = /^\s*for\s*=\s*(.+?)\s*$/i.exec(directive);
    if (!match) continue;

    let value = match[1].trim();
    if (value.startsWith('"') && value.endsWith('"') && value.length >= 2) {
      value = value.slice(1, -1).trim();
    }

    if (value.startsWith('[')) {
      const ipv6Match = /^\[([^\]]+)\](?::\d+)?$/.exec(value);
      if (ipv6Match && isIP(ipv6Match[1]) !== 0) {
        return ipv6Match[1];
      }
      return null;
    }

    const ipv4PortMatch = /^(\d{1,3}(?:\.\d{1,3}){3}):\d+$/.exec(value);
    const candidate = ipv4PortMatch ? ipv4PortMatch[1] : value;
    if (isIP(candidate) !== 0) {
      return candidate;
    }
    return null;
  }

  return null;
}

/**
 * Resolves the client IP for rate limiting when running behind a single trusted
 * reverse proxy (`trust proxy = 1`), supporting both `X-Forwarded-For` (via
 * Express `req.ip`) and standardized RFC 7239 `Forwarded` headers without
 * allowing client-side spoofing of earlier proxy hops.
 */
export function extractClientIp(req: Request): string {
  const trustProxyEnabled = Boolean(req.app?.get('trust proxy'));
  const remoteAddress = req.socket?.remoteAddress;

  if (trustProxyEnabled) {
    if (req.ip && req.ip !== remoteAddress) {
      return req.ip;
    }

    const forwardedIp = parseForwardedForIp(req.headers.forwarded);
    if (forwardedIp) {
      return forwardedIp;
    }
  }

  return req.ip || remoteAddress || 'unknown';
}
