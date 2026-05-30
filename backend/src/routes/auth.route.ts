import { Router } from 'express';
import { signupController, loginController } from '../controllers/auth.controller.ts';
import rateLimter from './../middlewares/ratelimiter.middleware';
import { logoutController } from './../controllers/auth.controller';
import { asyncHandler } from './../middlewares/asyncControllerType.middleware';

const router = Router();

router.post('/register', rateLimter, asyncHandler(signupController));
router.post('/login', rateLimter, asyncHandler(loginController));
router.post('/logout',asyncHandler(logoutController));

export default router;