import {Router} from 'express';
import { asyncHandler } from '../middlewares/asyncControllerType.middleware.js';
import {fetchAllUsersController,currentUserController} from '../controllers/user.controller.js';
import authMiddleware from '../middlewares/auth.middleware.js';

const userRoutes = Router();

userRoutes.get('/fetchAllusers',authMiddleware, asyncHandler(fetchAllUsersController));
userRoutes.get('/current-user', authMiddleware, asyncHandler(currentUserController));
export default userRoutes;