import { Request, Response } from 'express';
import {
  fetchAllUsersService,
  fetchCurrentUserService,
} from './../services/user.services.js';
import { HTTPSTATUS } from './../config/http.config.js';
import { AuthenticatedRequest } from '../types/type.js';
import cacheService from '../cache/cache.service.js';

export const currentUserController = async (
  req: AuthenticatedRequest,
  res: Response
) => {
  const isExistUser = req.user as AuthenticatedRequest["user"] | undefined;

  if (!isExistUser?.userId) {
    return res.status(HTTPSTATUS.UNAUTHORIZED).json({
      message: "Unauthorized",
    });
  }

  const userId = isExistUser.userId;
  const cacheKey = `user:${userId}`;

  const cachedUser = await cacheService.get(cacheKey);

  if (cachedUser) {
    return res.status(HTTPSTATUS.OK).json({
      source: "cache",
      user: cachedUser,
    });
  }

  const user = await fetchCurrentUserService(userId);

  if (!user) {
    return res.status(HTTPSTATUS.NOT_FOUND).json({
      message: "User not found",
    });
  }

  await cacheService.set(cacheKey, user, 60 * 60 * 30);

  return res.status(HTTPSTATUS.OK).json({
    user,
  });
};

export const fetchAllUsersController = async (_req: Request, res: Response) => {
  const allUser = await fetchAllUsersService();
  return res.status(HTTPSTATUS.OK).json({
    allUser,
  });
};
