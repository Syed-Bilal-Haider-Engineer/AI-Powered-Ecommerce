import {Router} from 'express';
import { asyncHandler } from '../middlewares/asyncControllerType.middleware';
import { fetchAllUsersService } from '../services/user.services';

const userRoutes = Router();

userRoutes.get('/fetchAllusers', asyncHandler(async (req, res) => {
  const users = await fetchAllUsersService();
  res.json(users);
}));

export default userRoutes;