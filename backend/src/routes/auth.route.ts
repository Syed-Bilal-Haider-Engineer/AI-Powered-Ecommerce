import { Router } from "express";
import { signupController, loginController } from "../controllers/auth.controller.ts";
import rateLimter from './../middlewares/ratelimiter.middleware';
import { logoutController } from './../controllers/auth.controller';

const router = Router();

router.post("/register", rateLimter, signupController);
router.post("/login", rateLimter, loginController);
router.post("/logout",logoutController);

export default router;