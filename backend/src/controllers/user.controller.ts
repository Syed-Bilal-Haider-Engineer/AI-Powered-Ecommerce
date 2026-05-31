import { Request, Response } from 'express';
import {
  fetchAllUsersService,
  fetchCurrentUserService,
} from './../services/user.services.js';
import { HTTPSTATUS } from './../config/http.config.js';
import { AuthenticatedRequest } from '../types/type.js';

export const currentUserController = async (req: AuthenticatedRequest, res: Response) => {
  const isExistUser = req.user as any;
  if (!isExistUser?.userId) {
    return res.status(HTTPSTATUS.UNAUTHORIZED).json({
      message: 'Unauthorized',
    });
  }
  const user = await fetchCurrentUserService(isExistUser?.userId);
  return res.status(HTTPSTATUS.OK).json({
    user,
  });
};

export const fetchAllUsersController = async (req: Request, res: Response) => {
  const allUser = await fetchAllUsersService();
  return res.status(HTTPSTATUS.OK).json({
    allUser,
  });
};
