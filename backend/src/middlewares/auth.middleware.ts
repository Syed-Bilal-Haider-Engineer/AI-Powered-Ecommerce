import { Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { AppError } from '../utils/app-error.js';
import { HTTPSTATUS } from '../config/http.config.js';
import { ErrorCodeEnum } from '../enums/error-code.enum.js';
import { AuthenticatedRequest } from '../types/type.js';

const verifyJwtToken = (token: string): AuthenticatedRequest => {
  try {
    return jwt.verify(
      token,
      process.env.JWT_SECRET as string,
    ) as AuthenticatedRequest;
  } catch {
    throw new AppError(
      'Invalid token',
      HTTPSTATUS.UNAUTHORIZED,
      ErrorCodeEnum.AUTH_INVALID_TOKEN,
    );
  }
};

export const authMiddleware = (
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction,
): void => {
  const token = req.cookies.token;

  if (!token) {
    res.status(HTTPSTATUS.UNAUTHORIZED).json({
      message: 'Unauthorized',
    });
    return;
  }

  const decoded = verifyJwtToken(token);
   // @ts-ignore
  req.user = decoded;
  next();
};

export default authMiddleware;