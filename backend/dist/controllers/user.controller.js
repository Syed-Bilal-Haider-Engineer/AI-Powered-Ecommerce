import { fetchAllUsersService, fetchCurrentUserService, } from './../services/user.services.js';
import { HTTPSTATUS } from './../config/http.config.js';
import cacheService from '../cache/cache.service.js';
export const currentUserController = async (req, res) => {
    const authUser = req.user;
    if (!authUser?.userId) {
        return res.status(HTTPSTATUS.UNAUTHORIZED).json({
            message: 'Unauthorized',
        });
    }
    const userId = Number(authUser.userId);
    const cacheKey = `user:${userId}`;
    const cachedUser = await cacheService.get(cacheKey);
    if (cachedUser) {
        return res.status(HTTPSTATUS.OK).json({
            source: 'cache',
            user: cachedUser,
        });
    }
    const user = await fetchCurrentUserService(userId);
    if (!user) {
        return res.status(HTTPSTATUS.NOT_FOUND).json({
            message: 'User not found',
        });
    }
    await cacheService.set(cacheKey, user, 60 * 60 * 30);
    return res.status(HTTPSTATUS.OK).json({
        source: 'db',
        user,
    });
};
export const fetchAllUsersController = async (_req, res) => {
    const users = await fetchAllUsersService();
    return res.status(HTTPSTATUS.OK).json({
        users,
    });
};
//# sourceMappingURL=user.controller.js.map