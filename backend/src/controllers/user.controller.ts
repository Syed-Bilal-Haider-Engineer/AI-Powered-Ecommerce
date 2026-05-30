import { Request, Response } from 'express';
import {
  fetchAllUsersService,
  fetchCurrentUserService,
} from './../services/user.services';
import { HTTPSTATUS } from './../config/http.config';

export const currentUserController = async (req: Request, res: Response) => {
  const isExistUser = req.user as any;
  if (!isExistUser?.userId) {
    return res.status(HTTPSTATUS.UNAUTHORIZED).json({
      message: 'Unauthorized',
    });
  }
  const user = await fetchCurrentUserService(isExistUser?.userId);
  return res.status(HTTPSTATUS.OK).json({
    user
  });
};

export const fetchAllUsersController = async (req: Request, res: Response) => {
  const allUser = await fetchAllUsersService(id);
  return res.status(HTTPSTATUS.OK).json({
    allUser,
  });
};
