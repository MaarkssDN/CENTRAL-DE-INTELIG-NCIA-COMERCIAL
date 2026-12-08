import type { Request, Response, NextFunction } from 'express';
import { fromNodeHeaders } from 'better-auth/node';
import { auth } from '../../lib/auth.js';
import { requestContext } from '../../lib/async-context.js';
import { UNVERIFIED_ROLE } from '../../lib/auth/authorization.js';
import { isDatabaseOffline } from '../../lib/prisma.js';

export interface AuthUser {
  id: string;
  email: string;
  name?: string;
  role: string;
  organizationId: string;
}

export interface AuthRequest extends Request {
  user: AuthUser;
}

export const DEMO_PREVIEW_USER: AuthUser = {
  id: 'preview-admin-1',
  email: 'admin@atlasgr.com.br',
  name: 'Administrador AtlasGR',
  role: 'ADMIN',
  organizationId: 'org-atlasgr-preview',
};

export async function authenticateToken(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    if (isDatabaseOffline()) {
      (req as AuthRequest).user = DEMO_PREVIEW_USER;
      requestContext.run({ tenantId: DEMO_PREVIEW_USER.organizationId }, () => next());
      return;
    }

    const session = await requestContext.run({ bypassRls: true }, () =>
      auth.api.getSession({ headers: fromNodeHeaders(req.headers) }),
    );

    if (!session?.user) {
      res.status(401).json({ success: false, error: 'Não autenticado' });
      return;
    }

    const rawUser = session.user as unknown as {
      id: string;
      email: string;
      name?: string | null;
      role?: string;
      organizationId?: string;
    };

    const user: AuthUser = {
      id: rawUser.id,
      email: rawUser.email,
      name: rawUser.name || undefined,
      role: rawUser.role || UNVERIFIED_ROLE,
      organizationId: rawUser.organizationId || '',
    };

    (req as AuthRequest).user = user;
    requestContext.run({ tenantId: user.organizationId }, () => next());
  } catch (err) {
    if (isDatabaseOffline()) {
      (req as AuthRequest).user = DEMO_PREVIEW_USER;
      requestContext.run({ tenantId: DEMO_PREVIEW_USER.organizationId }, () => next());
      return;
    }
    res.status(401).json({ success: false, error: 'Sessão inválida ou expirada' });
  }
}
