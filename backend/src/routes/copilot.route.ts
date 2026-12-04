import { Router } from 'express';
import { asyncHandler } from '../middlewares/asyncControllerType.middleware.js';
import {
  chatController,
  decisionController,
  sessionController,
} from '../controllers/copilot/copilot.controller.js';

const copilotRoutes = Router();

copilotRoutes.post('/chat', asyncHandler(chatController));
copilotRoutes.get('/sessions/:sessionId', asyncHandler(sessionController));
copilotRoutes.post('/actions/:actionId/decision', asyncHandler(decisionController));

export default copilotRoutes;
