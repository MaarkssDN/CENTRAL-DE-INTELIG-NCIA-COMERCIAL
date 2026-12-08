import type { Request, Response, NextFunction } from 'express';
import { logger } from '../../lib/logger.js';

export class AppError extends Error {
  public readonly statusCode: number;
  public readonly details?: unknown;

  constructor(message: string, statusCode = 500, details?: unknown) {
    super(message);
    this.name = 'AppError';
    this.statusCode = statusCode;
    this.details = details;
  }
}

export function errorHandler(err: unknown, req: Request, res: Response, _next: NextFunction): void {
  if (res.headersSent) return;

  if (err instanceof AppError) {
    res.status(err.statusCode).json({
      success: false,
      error: err.message,
      ...(err.details ? { details: err.details } : {}),
    });
    return;
  }

  const message = err instanceof Error ? err.message : 'Internal server error';
  logger.error({ err, path: req.path, method: req.method }, 'Unhandled API error');

  if (
    message.includes('ECONNREFUSED') ||
    message.includes('Prisma') ||
    message.includes('Database')
  ) {
    res.status(503).json({
      success: false,
      error: 'Serviço de banco de dados indisponível neste ambiente de preview.',
    });
    return;
  }

  res.status(500).json({
    success: false,
    error: message,
  });
}
