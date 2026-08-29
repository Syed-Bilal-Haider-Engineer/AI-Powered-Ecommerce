import { checkoutService } from '../services/checkout.service.js';
import cacheService from '../cache/cache.service.js';
import { HTTPSTATUS } from '../config/http.config.js';
export const checkoutController = async (req, res) => {
    const user = req.user;
    if (!user?.userId) {
        return res.status(HTTPSTATUS.UNAUTHORIZED).json({
            success: false,
            message: 'Unauthorized',
        });
    }
    const result = await checkoutService(Number(user.userId), req.body);
    await cacheService.del('orders:all');
    await cacheService.del(`orders:user:${user.userId}`);
    return res.status(HTTPSTATUS.CREATED).json(result);
};
//# sourceMappingURL=checkout.controller.js.map