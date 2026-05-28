import { Request, Response, NextFunction } from 'express';
import { HTTPSTATUS } from '../config/http.config';
import { ErrorCodeEnum } from '../enums/error-code.enum';
import { AppError } from './../utils/app-error';

export const errorHandler = (
  error: any,
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  
  if (error instanceof AppError) {
    return res.status(error.statusCode).json({
      message: error.message,
      errorCode: error.errorCode,
    });
  }

  return res.status(HTTPSTATUS.INTERNAL_SERVER_ERROR).json({
    message: 'Internal Server Error',
    errorCode: ErrorCodeEnum.INTERNAL_SERVER_ERROR,
  });
};