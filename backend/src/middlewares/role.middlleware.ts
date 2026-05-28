import { Request, Response, NextFunction } from 'express';
import { HTTPSTATUS } from '../config/http.config';

export const authorizeRole = (roles: string[]) => {
  return (req: Request, res: Response, next: NextFunction) => {
    const user = req.user;

    if (!user) {
      return res.status(HTTPSTATUS.UNAUTHORIZED).json({
        message: 'Unauthorized',
      });
    }

    if (!roles.includes(user.role)) {
      return res.status(HTTPSTATUS.FORBIDDEN).json({
        message: 'Access denied',
      });
    }

    next();
  };
};