import { Response, NextFunction } from 'express';
import { HTTPSTATUS } from '../config/http.config.js';
import { AuthenticatedRequest } from '../types/type.js';

export const authorizeRole = (roles: string[]) => {
  const normalizedRoles = roles.map((role) => role.toLowerCase());

  return (
    req: AuthenticatedRequest,
    res: Response,
    next: NextFunction,
  ): void => {
    const userRole = req.user?.role?.toLowerCase();

    if (!userRole) {
      res.status(HTTPSTATUS.UNAUTHORIZED).json({
        message: 'Unauthorized',
      });
      return;
    }

    if (!normalizedRoles.includes(userRole)) {
      res.status(HTTPSTATUS.FORBIDDEN).json({
        message: 'Access denied',
      });
      return;
    }

    next();
  };
};
