import { Response, NextFunction } from 'express';
import { HTTPSTATUS } from '../config/http.config.js';
import { AuthenticatedRequest } from '../types/type.js';

export const authorizeRole = (roles: string[]) => {
  return (
    req: AuthenticatedRequest,
    res: Response,
    next: NextFunction,
  ): void => {
    const user = req.user as { role?: string };

    if (!user) {
      res.status(HTTPSTATUS.UNAUTHORIZED).json({
        message: 'Unauthorized',
      });
      return;
    }

    if (!roles.includes(user?.role || '')) {
      res.status(HTTPSTATUS.FORBIDDEN).json({
        message: 'Access denied',
      });
      return;
    }

    next();
  };
};