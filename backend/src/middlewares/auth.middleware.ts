import {  Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { AppError } from '../utils/app-error.js';
import { HTTPSTATUS } from '../config/http.config.js';
import { ErrorCodeEnum } from '../enums/error-code.enum.js';
import { AuthenticatedRequest } from '../types/type.js';

const verifyJwtToken = (token: string):AuthenticatedRequest => {
  try {
    return jwt.verify(token, process.env.JWT_SECRET as string) as AuthenticatedRequest;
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
) => {
  const token = req.cookies.token;

  if (!token) {
    return res.status(HTTPSTATUS.UNAUTHORIZED).json({
      message: 'Unauthorized',
    });
  }

  const decoded = verifyJwtToken(token);
  req.user = decoded;
  next();
  
};

export default authMiddleware;