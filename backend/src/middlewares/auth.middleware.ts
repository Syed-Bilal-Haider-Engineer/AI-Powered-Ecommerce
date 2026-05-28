import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { AppError } from '../utils/app-error';
import { HTTPSTATUS } from '../config/http.config';
import { ErrorCodeEnum } from '../enums/error-code.enum';

const verifyJwtToken = (token: string) => {
  try {
    return jwt.verify(token, process.env.JWT_SECRET as string);
  } catch {
    throw new AppError(
      'Invalid token',
      HTTPSTATUS.UNAUTHORIZED,
      ErrorCodeEnum.AUTH_INVALID_TOKEN,
    );
  }
};

export const authMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const token = req.cookies.token;

  if (!token) {
    return res.status(401).json({
      message: 'Unauthorized',
    });
  }

    const decoded = verifyJwtToken(token);
    req.user = decoded;
    next();
  
};

export default authMiddleware;