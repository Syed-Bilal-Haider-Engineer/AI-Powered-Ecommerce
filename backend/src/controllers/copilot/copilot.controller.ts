import { Response } from 'express';
import { HTTPSTATUS } from '../../config/http.config.js';
import { AuthenticatedRequest } from '../../types/type.js';
import { chatWithCopilot, decideCartAction, getCopilotSession } from '../../copilot/copilot.service.js';
import {
  actionParamsSchema,
  chatRequestSchema,
  decisionRequestSchema,
  parseInput,
  sessionParamsSchema,
} from '../../copilot/copilot.validator.js';

const routeParam = (value: string | string[] | undefined) =>
  Array.isArray(value) ? value[0] : value;

export const chatController = async (req: AuthenticatedRequest, res: Response) => {
  const body = parseInput(chatRequestSchema, req.body);
  const result = await chatWithCopilot({
    message: body.message,
    userId: req.user?.userId ?? null,
    sessionId: body.sessionId,
    cart: body.cart,
  });

  res.status(HTTPSTATUS.OK).json(result);
};

export const sessionController = async (req: AuthenticatedRequest, res: Response) => {
  const params = parseInput(sessionParamsSchema, {
    sessionId: routeParam(req.params.sessionId),
  });
  const result = await getCopilotSession(params.sessionId, req.user?.userId ?? null);
  res.status(HTTPSTATUS.OK).json(result);
};

export const decisionController = async (req: AuthenticatedRequest, res: Response) => {
  const params = parseInput(actionParamsSchema, {
    actionId: routeParam(req.params.actionId),
  });
  const body = parseInput(decisionRequestSchema, req.body);
  const result = await decideCartAction({
    actionId: params.actionId,
    sessionId: body.sessionId,
    decision: body.decision,
    userId: req.user?.userId ?? null,
  });

  res.status(HTTPSTATUS.OK).json(result);
};
