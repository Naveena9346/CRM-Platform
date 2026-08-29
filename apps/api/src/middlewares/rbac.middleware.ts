import { Response, NextFunction } from 'express';
import { UserRole } from '@crm/shared';
import { AuthenticatedRequest } from './auth.middleware';
import { sendError } from '../utils/apiResponse';

export function authorizeRoles(...allowedRoles: UserRole[]) {
  return (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    if (!req.user) {
      return sendError(res, 'User authentication required', 401, 'UNAUTHORIZED');
    }

    if (!allowedRoles.includes(req.user.role)) {
      return sendError(
        res,
        `Forbidden: Role '${req.user.role}' lacks permission to execute this operation`,
        403,
        'FORBIDDEN'
      );
    }

    return next();
  };
}
