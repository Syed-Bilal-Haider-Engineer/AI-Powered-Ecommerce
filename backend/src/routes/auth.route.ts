import { Router } from "express";
import { signupController, loginController } from "../controllers/auth.controller.ts";

const router = Router();

router.post("/register", signupController);
router.post("/login", loginController);

export default router;