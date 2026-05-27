import { Router } from "express";
import { signupController, loginController } from "../controllers/auth.controller.ts";
import rateLimter from './../middlewares/ratelimiter.middleware';

const router = Router();

router.post("/register", rateLimter, signupController);
router.post("/login", rateLimter, loginController);

export default router;