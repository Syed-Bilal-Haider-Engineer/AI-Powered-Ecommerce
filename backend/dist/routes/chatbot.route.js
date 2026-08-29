import { Router } from 'express';
import { asyncHandler } from '../middlewares/asyncControllerType.middleware.js';
import chatbotController from '../controllers/chatbot/chatbot.controller.js';
const chatRoutes = Router();
// REST resources
chatRoutes.post('/', asyncHandler(chatbotController));
export default chatRoutes;
//# sourceMappingURL=chatbot.route.js.map