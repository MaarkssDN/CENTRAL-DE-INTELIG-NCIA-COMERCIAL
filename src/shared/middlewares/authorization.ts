import type { Request, Response, NextFunction } from 'express';
import type { AuthRequest } from './authenticateToken.js';

export function requireTenant(req: Request, res: Response, next: NextFunction): void {
  const user = (req as AuthRequest).user;
  if (!user?.organizationId) {
    res.status(403).json({
      success: false,
      error: 'Organização (tenant) não associada à sessão do usuário.',
    });
    return;
  }
  next();
}
