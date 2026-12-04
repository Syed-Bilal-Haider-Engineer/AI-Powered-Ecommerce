import ai from '../config/ai.config.js';
import { HTTPSTATUS } from '../config/http.config.js';
import { ErrorCodeEnum } from '../enums/error-code.enum.js';
import { AppError } from '../utils/app-error.js';
import { isCopilotConfigured } from './catalogue-index.js';
import { describeCart, getProductById, searchCatalogue } from './catalogue.js';
import { copilotLog } from './copilot.logger.js';
import {
  ensureCopilotSchema,
  getCartAction,
  insertMessage,
  listMessages,
  openSession,
  resolveCartAction,
} from './copilot.repository.js';
import { runShoppingAgent } from './shopping-agent.js';
import { createTurnContext, turnContext } from './turn-context.js';
import {
  FALLBACK_PRODUCT_IMAGE,
  toProductCard,
  type CartActionName,
  type CartMutation,
  type CatalogueProduct,
} from './copilot.types.js';

type ChatInput = {
  message: string;
  userId: number | null;
  sessionId: string | undefined;
  cart: { id: string | number; qty: number }[] | undefined;
};

const withTimeout = async <T>(promise: Promise<T>, ms: number, label: string): Promise<T> => {
  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    return await Promise.race([
      promise,
      new Promise<T>((_, reject) => {
        timer = setTimeout(() => reject(new Error(`${label} timed out`)), ms);
      }),
    ]);
  } finally {
    if (timer) clearTimeout(timer);
  }
};

const formatCatalogue = (
  found: Awaited<ReturnType<typeof searchCatalogue>>,
) => {
  const rows = found.products.map(
    (product) =>
      `- id ${product.id}: ${product.name}; EUR ${product.price.toFixed(2)}; stock ${product.stock}; ${product.description.slice(0, 280)}`,
  );

  return [
    `Prefetched catalogue via ${found.retrieval} retrieval. Confirm with tools before recommending:`,
    rows.length ? rows.join('\n') : 'No catalogue rows were prefetched.',
    found.notes.length ? `Store notes:\n${found.notes.join('\n')}` : '',
  ]
    .filter(Boolean)
    .join('\n');
};

const fallbackAnswer = async (message: string, catalogueContext: string) => {
  if (!ai) {
    return 'I could not reach the shopping model. Please try again in a moment.';
  }

  const response = await ai.models.generateContent({
    model: process.env.COPILOT_MODEL || 'gemini-2.5-flash',
    contents: [
      'Answer from the catalogue context only. Do not invent products, prices, or stock.',
      'Do not say a cart, price, stock count, or payment was changed.',
      catalogueContext,
      `Customer message: ${message}`,
    ].join('\n\n'),
  });

  return (response.text || '').trim().slice(0, 4000);
};

const summaryFor = (action: CartActionName, name: string | null, qty: number) => {
  if (action === 'clear') return 'Clear every item from your cart';
  if (!name) return 'Update your cart';
  if (action === 'add') return `Add ${qty} × ${name}`;
  if (action === 'update') return `Set ${name} quantity to ${qty}`;
  return `Remove ${name} from your cart`;
};

const conflict = (message: string) =>
  new AppError(message, HTTPSTATUS.CONFLICT, ErrorCodeEnum.VALIDATION_ERROR);

export const chatWithCopilot = async (input: ChatInput) => {
  if (!isCopilotConfigured()) {
    throw new AppError(
      'Chat assistant is not configured on this deployment.',
      HTTPSTATUS.SERVICE_UNAVAILABLE,
      ErrorCodeEnum.INTERNAL_SERVER_ERROR,
    );
  }

  const started = Date.now();
  await ensureCopilotSchema();
  const sessionId = await openSession(input.sessionId, input.userId);
  const history = await listMessages(sessionId, 8);
  await insertMessage({
    sessionId,
    role: 'user',
    content: input.message,
  });

  const found = await searchCatalogue(input.message, 6);
  const catalogueContext = formatCatalogue(found);
  const cartContext = await describeCart(input.cart ?? []);
  const turn = createTurnContext(sessionId, input.userId);
  let answer = '';
  let usedFallback = false;

  try {
    answer = await turnContext.run(turn, () =>
      withTimeout(
        runShoppingAgent({
          message: input.message,
          history: history.map((message) => ({
            role: message.role,
            content: message.content,
          })),
          catalogueContext,
          cartContext,
          signedIn: input.userId !== null,
        }),
        35_000,
        'shopping agent',
      ),
    );
  } catch (error) {
    usedFallback = true;
    copilotLog.error('agent_failed', {
      message: error instanceof Error ? error.message : 'unknown',
    });
    try {
      answer = await withTimeout(
        fallbackAnswer(input.message, catalogueContext),
        12_000,
        'shopping fallback',
      );
    } catch (fallbackError) {
      copilotLog.error('fallback_failed', {
        message: fallbackError instanceof Error ? fallbackError.message : 'unknown',
      });
      answer = '';
    }
  }

  const recalled: CatalogueProduct[] = turn.products.size
    ? [...turn.products.values()]
    : found.products;
  const cards = recalled.slice(0, 6).map(toProductCard);
  const proposal = turn.proposal;

  if (!answer) {
    answer = proposal
      ? `${proposal.summary}. Approve it below. Nothing has been changed yet.`
      : cards.length
        ? 'Here are the closest matches from the catalogue.'
        : 'I could not find a catalogue match for that. Try a product name or a short description of what you need.';
  }

  const message = await insertMessage({
    sessionId,
    role: 'assistant',
    content: answer,
    products: cards,
    pendingAction: proposal,
  });

  copilotLog.info('chat_completed', {
    sessionId,
    userId: input.userId,
    tools: turn.toolCalls,
    products: cards.length,
    proposed: proposal?.action ?? null,
    fallback: usedFallback,
    durationMs: Date.now() - started,
  });

  return {
    success: true as const,
    sessionId,
    message,
  };
};

export const getCopilotSession = async (sessionId: string, userId: number | null) => {
  await ensureCopilotSchema();
  await openSession(sessionId, userId);
  const messages = await listMessages(sessionId, 40);

  return {
    success: true as const,
    sessionId,
    messages,
  };
};

export const decideCartAction = async (input: {
  actionId: string;
  sessionId: string;
  decision: 'approve' | 'reject';
  userId: number | null;
}) => {
  await ensureCopilotSchema();
  await openSession(input.sessionId, input.userId);

  const stored = await getCartAction(input.actionId, input.sessionId);
  if (!stored || stored.status !== 'pending') {
    throw conflict('That cart change is no longer waiting for approval.');
  }

  if (input.decision === 'reject') {
    await resolveCartAction(stored.id, input.sessionId, 'rejected');
    copilotLog.info('cart_action_rejected', { actionId: stored.id, sessionId: input.sessionId });
    return {
      success: true as const,
      action: {
        id: stored.id,
        status: 'rejected' as const,
        action: stored.action,
        summary: 'Declined',
      },
      cart: null,
    };
  }

  let cart: CartMutation;

  if (stored.action === 'clear') {
    cart = { operation: 'clear', item: null };
  } else {
    if (!stored.product_id) {
      throw conflict('That product is no longer available.');
    }

    const product = await getProductById(stored.product_id);
    if (!product) {
      throw conflict('That product is no longer available.');
    }

    if ((stored.action === 'add' || stored.action === 'update') && product.stock < stored.quantity) {
      throw conflict(
        product.stock <= 0
          ? `${product.name} is out of stock.`
          : `Only ${product.stock} of ${product.name} are left in stock.`,
      );
    }

    cart = {
      operation: stored.action,
      item: {
        id: String(product.id),
        name: product.name,
        price: product.price,
        qty: stored.quantity,
        image_url: product.imageUrl || FALLBACK_PRODUCT_IMAGE,
        stock: product.stock,
      },
    };
  }

  const resolved = await resolveCartAction(stored.id, input.sessionId, 'approved');
  if (!resolved) {
    throw conflict('That cart change is no longer waiting for approval.');
  }

  copilotLog.info('cart_action_approved', {
    actionId: stored.id,
    sessionId: input.sessionId,
    operation: stored.action,
  });

  return {
    success: true as const,
    action: {
      id: stored.id,
      status: 'approved' as const,
      action: stored.action,
      summary: summaryFor(stored.action, cart.item?.name ?? null, stored.quantity),
    },
    cart,
  };
};
