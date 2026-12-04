import { api } from '@/src/shared/lib/api/client';
import type { ChatMessage, PendingCartAction } from '@/src/features/chatbot/types';

export type CopilotCartLine = {
  id: string;
  qty: number;
};

export type CartMutation = {
  operation: PendingCartAction['action'];
  item: {
    id: string;
    name: string;
    price: number;
    qty: number;
    image_url: string;
    stock: number;
  } | null;
};

export type CopilotChatResponse = {
  success: boolean;
  sessionId: string;
  message: ChatMessage;
};

export type CopilotSessionResponse = {
  success: boolean;
  sessionId: string;
  messages: ChatMessage[];
};

export type CopilotDecisionResponse = {
  success: boolean;
  action: {
    id: string;
    status: PendingCartAction['status'];
    action: PendingCartAction['action'];
    summary: string;
  };
  cart: CartMutation | null;
};

export const sendCopilotMessage = async (input: {
  message: string;
  sessionId?: string;
  cart: CopilotCartLine[];
}) => {
  const { data } = await api.post<CopilotChatResponse>('/copilot/chat', input, {
    timeout: 60000,
  });
  return data;
};

export const getCopilotSession = async (sessionId: string) => {
  const { data } = await api.get<CopilotSessionResponse>(`/copilot/sessions/${sessionId}`, {
    timeout: 15000,
  });
  return data;
};

export const decideCopilotAction = async (input: {
  actionId: string;
  sessionId: string;
  decision: 'approve' | 'reject';
}) => {
  const { data } = await api.post<CopilotDecisionResponse>(
    `/copilot/actions/${input.actionId}/decision`,
    { sessionId: input.sessionId, decision: input.decision },
    { timeout: 20000 },
  );
  return data;
};
