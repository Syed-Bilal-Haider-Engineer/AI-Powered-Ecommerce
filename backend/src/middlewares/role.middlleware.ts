import { Response, NextFunction } from 'express';
import { HTTPSTATUS } from '../config/http.config.js';
import { AuthenticatedRequest } from '../types/type.js';

export const authorizeRole = (roles: string[]) => {
  return (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    const user = req.user as { role?: string };

    if (!user) {
      return res.status(HTTPSTATUS.UNAUTHORIZED).json({
        message: 'Unauthorized'
      });
    }

    if (!roles.includes(user?.role || '')) {
      return res.status(HTTPSTATUS.FORBIDDEN).json({
        message: 'Access denied',
      });
    }

    next();
  };
};