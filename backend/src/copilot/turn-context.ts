import { AsyncLocalStorage } from 'node:async_hooks';
import type { CatalogueProduct, PendingCartAction } from './copilot.types.js';

export type TurnContext = {
  sessionId: string;
  userId: number | null;
  products: Map<number, CatalogueProduct>;
  proposal: PendingCartAction | null;
  toolCalls: number;
};

export const turnContext = new AsyncLocalStorage<TurnContext>();

export const createTurnContext = (
  sessionId: string,
  userId: number | null,
): TurnContext => ({
  sessionId,
  userId,
  products: new Map(),
  proposal: null,
  toolCalls: 0,
});

export const rememberProducts = (products: CatalogueProduct[]) => {
  const turn = turnContext.getStore();
  if (!turn) return;

  for (const product of products) {
    if (!turn.products.has(product.id)) {
      turn.products.set(product.id, product);
    }
  }
};
