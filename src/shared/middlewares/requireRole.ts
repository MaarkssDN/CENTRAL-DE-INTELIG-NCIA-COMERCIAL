import type { Request, Response, NextFunction } from 'express';
import type { AuthRequest } from './authenticateToken.js';
import { hasRequiredRole } from '../../lib/auth/authorization.js';

export function requireRole(allowedRoles: readonly string[]) {
  return (req: Request, res: Response, next: NextFunction): void => {
    const user = (req as AuthRequest).user;
    if (!user || !hasRequiredRole(user.role, allowedRoles)) {
      res.status(403).json({
        success: false,
        error: 'Permissão insuficiente para executar esta operação.',
      });
      return;
    }
    next();
  };
}
