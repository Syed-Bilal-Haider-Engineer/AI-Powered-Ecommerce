import { Router } from 'express';
import { signupController, loginController } from '../controllers/auth.controller.js';
import rateLimter from './../middlewares/ratelimiter.middleware.js';
import { logoutController } from './../controllers/auth.controller.js';
import { asyncHandler } from './../middlewares/asyncControllerType.middleware.js';
const authRoutes = Router();
authRoutes.post('/register', rateLimter, asyncHandler(signupController));
authRoutes.post('/login', rateLimter, asyncHandler(loginController));
authRoutes.post('/logout', asyncHandler(logoutController));
export default authRoutes;
//# sourceMappingURL=auth.route.js.map