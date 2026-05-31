import {Router} from 'express';
import { asyncHandler } from '../middlewares/asyncControllerType.middleware.js';
import {fetchAllUsersController,currentUserController} from '../controllers/user.controller.js';

const userRoutes = Router();

userRoutes.get('/fetchAllusers', asyncHandler(fetchAllUsersController));
userRoutes.get('/current-user', asyncHandler(currentUserController));
export default userRoutes;