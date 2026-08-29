import { Router } from 'express';
import { asyncHandler } from '../middlewares/asyncControllerType.middleware.js';
import { fetchAllUsersController, currentUserController, } from '../controllers/user.controller.js';
import { authorizeRole } from './../middlewares/role.middlleware.js';
const userRoutes = Router();
// REST resources
userRoutes.get('/', authorizeRole(['admin']), asyncHandler(fetchAllUsersController));
userRoutes.get('/me', asyncHandler(currentUserController));
// Backward-compatible aliases for old frontend code.
userRoutes.get('/fetchAllusers', authorizeRole(['admin']), asyncHandler(fetchAllUsersController));
userRoutes.get('/current-user', asyncHandler(currentUserController));
export default userRoutes;
//# sourceMappingURL=user.route.js.map