import type { Request, Response, NextFunction } from 'express';

export function observabilityMiddleware(_req: Request, _res: Response, next: NextFunction): void {
  next();
}
