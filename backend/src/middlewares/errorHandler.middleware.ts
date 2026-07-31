import { Request, Response, NextFunction } from 'express';
import { HTTPSTATUS } from '../config/http.config.js';
import { ErrorCodeEnum } from '../enums/error-code.enum.js';
import { AppError } from './../utils/app-error.js';

export const errorHandler = (
  error: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction,
) => {
  if (error instanceof AppError) {
    return res.status(error.statusCode).json({
      message: error.message,
      errorCode: error.errorCode,
    });
  }

  if (error instanceof Error) {
    console.error(error.message);
  } else {
    console.error(error);
  }

  return res.status(HTTPSTATUS.INTERNAL_SERVER_ERROR).json({
    message: 'Internal Server Error',
    errorCode: ErrorCodeEnum.INTERNAL_SERVER_ERROR,
  });
};
