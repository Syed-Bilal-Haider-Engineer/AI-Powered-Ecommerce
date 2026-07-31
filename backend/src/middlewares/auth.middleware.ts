import { Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { AppError } from '../utils/app-error.js';
import { HTTPSTATUS } from '../config/http.config.js';
import { ErrorCodeEnum } from '../enums/error-code.enum.js';
import { AuthenticatedRequest } from '../types/type.js';

type DecodedToken = {
  userId: number;
  role?: string;
};

const verifyJwtToken = (token: string): DecodedToken => {
  try {
    return jwt.verify(token, process.env.JWT_SECRET as string) as DecodedToken;
  } catch {
    throw new AppError(
      'Invalid token',
      HTTPSTATUS.UNAUTHORIZED,
      ErrorCodeEnum.AUTH_INVALID_TOKEN,
    );
  }
};

const getTokenFromRequest = (req: AuthenticatedRequest) => {
  const cookieToken = req.cookies?.token;
  const authorization = req.headers.authorization;

  if (cookieToken) return cookieToken;

  if (authorization?.startsWith('Bearer ')) {
    return authorization.slice('Bearer '.length).trim();
  }

  return null;
};

export const authMiddleware = (
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction,
): void => {
  const token = getTokenFromRequest(req);

  if (!token) {
    res.status(HTTPSTATUS.UNAUTHORIZED).json({
      message: 'Unauthorized',
    });
    return;
  }

  const decoded = verifyJwtToken(token);
  req.user = decoded;
  next();
};

export default authMiddleware;
