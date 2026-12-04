import { Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { AuthenticatedRequest } from '../types/type.js';

type DecodedToken = {
  userId: number;
  role?: string;
};

const readToken = (req: AuthenticatedRequest) => {
  const cookieToken = req.cookies?.token;
  if (typeof cookieToken === 'string' && cookieToken) return cookieToken;

  const authorization = req.headers.authorization;
  if (authorization?.startsWith('Bearer ')) {
    return authorization.slice('Bearer '.length).trim();
  }

  return null;
};

export const optionalAuthMiddleware = (
  req: AuthenticatedRequest,
  _res: Response,
  next: NextFunction,
) => {
  const token = readToken(req);
  const secret = process.env.JWT_SECRET;

  if (token && secret) {
    try {
      const decoded = jwt.verify(token, secret) as DecodedToken;
      if (typeof decoded.userId === 'number') {
        req.user = decoded.role
          ? { userId: decoded.userId, role: decoded.role }
          : { userId: decoded.userId };
      }
    } catch {
      // A stale token should not block a guest shopping conversation.
    }
  }

  next();
};
