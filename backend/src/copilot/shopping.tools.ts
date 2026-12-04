import { tool, type JSONValue } from 'llamaindex';
import { z } from 'zod';
import { getOrdersCurrentUser } from '../services/order.service.js';
import {
  getProductById,
  getProductsByIds,
  productFact,
  searchCatalogue,
} from './catalogue.js';
import { copilotLog } from './copilot.logger.js';
import { findPendingAction, insertCartAction } from './copilot.repository.js';
import { rememberProducts, turnContext } from './turn-context.js';
import {
  FALLBACK_PRODUCT_IMAGE,
  type CartActionName,
  type CatalogueProduct,
  type PendingCartAction,
} from './copilot.types.js';

export const ALLOWED_TOOLS = [
  'search_catalogue',
  'get_product_details',
  'check_stock',
  'compare_products',
  'propose_cart_change',
  'get_my_orders',
] as const;

const searchSchema = z.object({
  query: z.string().trim().min(1).max(200).describe('Natural-language product search'),
  limit: z.number().int().min(1).max(8).optional().describe('Maximum products to return'),
});

const idNumber = z.number().int().min(1).describe('Catalogue product id');

const productIdSchema = z.object({
  productId: idNumber,
});

const compareSchema = z.object({
  productIds: z.array(z.number().int().min(1)).min(2).max(4).describe('Two to four product ids'),
});

const cartSchema = z.object({
  action: z.enum(['add', 'update', 'remove', 'clear']).describe('Proposed cart change. This does not apply it.'),
  productId: z.number().int().min(1).optional().describe('Required except when action is clear'),
  quantity: z.number().int().min(1).max(99).optional().describe('Quantity to add or the new absolute quantity'),
});

const ordersSchema = z.object({
  limit: z.number().int().min(1).max(5).optional().describe('How many recent orders to read'),
});

const asJson = (value: unknown): JSONValue => JSON.parse(JSON.stringify(value)) as JSONValue;

const guardTurn = () => {
  const turn = turnContext.getStore();
  if (!turn) return { error: 'This tool is unavailable outside a shopping conversation.' };

  turn.toolCalls += 1;
  if (turn.toolCalls > 8) {
    return { error: 'Tool call limit reached for this message.' };
  }

  return null;
};

const runTool = async (name: string, execute: () => Promise<JSONValue>): Promise<JSONValue> => {
  const blocked = guardTurn();
  if (blocked) return blocked;

  const started = Date.now();
  try {
    const value = await execute();
    copilotLog.info('tool_ok', { tool: name, durationMs: Date.now() - started });
    return value;
  } catch (error) {
    copilotLog.error('tool_failed', {
      tool: name,
      durationMs: Date.now() - started,
      message: error instanceof Error ? error.message : 'unknown',
    });
    return { error: 'That lookup failed. Try again in a moment.' };
  }
};

const summaryFor = (action: CartActionName, product: CatalogueProduct | null, qty: number) => {
  if (action === 'clear') return 'Clear every item from your cart';
  if (!product) return 'Update your cart';
  if (action === 'add') return `Add ${qty} × ${product.name}`;
  if (action === 'update') return `Set ${product.name} quantity to ${qty}`;
  return `Remove ${product.name} from your cart`;
};

const buildProposal = (
  action: CartActionName,
  product: CatalogueProduct | null,
  qty: number,
): PendingCartAction => ({
  id: crypto.randomUUID(),
  action,
  status: 'pending',
  summary: summaryFor(action, product, qty),
  productId: product ? String(product.id) : null,
  name: product?.name ?? null,
  qty,
  price: product?.price ?? null,
  currency: '€',
  imageUrl: product ? product.imageUrl || FALLBACK_PRODUCT_IMAGE : null,
  stock: product?.stock ?? null,
});

export const createShoppingTools = () => {
  const tools = [
    tool(
      async ({ query, limit }) =>
        runTool('search_catalogue', async () => {
          const found = await searchCatalogue(query, limit ?? 6);
          rememberProducts(found.products);
          return asJson({
            retrieval: found.retrieval,
            notes: found.notes,
            products: found.products.map(productFact),
          });
        }),
      {
        name: 'search_catalogue',
        description:
          'Search the live catalogue with natural language. Use this before recommending, comparing, or answering a product question. Prices and stock in the result are authoritative.',
        parameters: searchSchema,
      },
    ),
    tool(
      async ({ productId }) =>
        runTool('get_product_details', async () => {
          const product = await getProductById(productId);
          if (!product) return { error: 'Product not found.' };
          rememberProducts([product]);
          return asJson({ product: productFact(product) });
        }),
      {
        name: 'get_product_details',
        description:
          'Read one product, including its description, current EUR price, and stock. Use this for product questions.',
        parameters: productIdSchema,
      },
    ),
    tool(
      async ({ productId }) =>
        runTool('check_stock', async () => {
          const product = await getProductById(productId);
          if (!product) return { error: 'Product not found.' };
          rememberProducts([product]);
          return asJson({
            productId: product.id,
            name: product.name,
            stock: product.stock,
            inStock: product.stock > 0,
          });
        }),
      {
        name: 'check_stock',
        description: 'Read the current stock count for one product. This never changes stock.',
        parameters: productIdSchema,
      },
    ),
    tool(
      async ({ productIds }) =>
        runTool('compare_products', async () => {
          const products = await getProductsByIds(productIds);
          rememberProducts(products);
          return asJson({
            products: products.map(productFact),
            missingIds: productIds.filter((id: number) => !products.some((product) => product.id === id)),
          });
        }),
      {
        name: 'compare_products',
        description:
          'Load two to four products so you can compare price, stock, and description using only those facts.',
        parameters: compareSchema,
      },
    ),
    tool(
      async ({ action, productId, quantity }) =>
        runTool('propose_cart_change', async () => {
          const turn = turnContext.getStore();
          if (!turn) return { error: 'Cart proposals are unavailable.' };
          if (turn.proposal) {
            return {
              error: 'A cart change is already waiting for approval. Wait for the customer to approve or reject it.',
            };
          }

          const existing = await findPendingAction(turn.sessionId);
          if (existing) {
            return {
              error: 'This conversation already has a cart change waiting for approval.',
            };
          }

          const qty = quantity ?? 1;
          let product: CatalogueProduct | null = null;

          if (action !== 'clear') {
            if (!productId) return { error: 'productId is required for this cart change.' };
            product = await getProductById(productId);
            if (!product) return { error: 'Product not found.' };
            if ((action === 'add' || action === 'update') && product.stock < qty) {
              return {
                error:
                  product.stock <= 0
                    ? `${product.name} is out of stock.`
                    : `Only ${product.stock} of ${product.name} are in stock.`,
              };
            }
          }

          const proposal = buildProposal(action, product, qty);
          await insertCartAction({
            sessionId: turn.sessionId,
            userId: turn.userId,
            action: proposal,
            productId: product?.id ?? null,
          });
          turn.proposal = proposal;
          if (product) rememberProducts([product]);

          return asJson({
            status: 'pending_customer_approval',
            applied: false,
            proposal,
            note: 'The cart was not changed. The customer must approve this in the chat.',
          });
        }),
      {
        name: 'propose_cart_change',
        description:
          'Propose adding, updating, removing, or clearing cart items. This only records a pending approval. It does not modify the cart, stock, price, or payment.',
        parameters: cartSchema,
      },
    ),
    tool(
      async ({ limit }) =>
        runTool('get_my_orders', async () => {
          const turn = turnContext.getStore();
          if (!turn?.userId) {
            return {
              signedIn: false,
              orders: [],
              note: 'The customer is not signed in, so orders cannot be read.',
            };
          }

          const orders = await getOrdersCurrentUser(turn.userId);
          return asJson({
            signedIn: true,
            orders: orders.slice(0, limit ?? 5).map((order) => ({
              orderId: order.order_id,
              status: order.status,
              totalEur: Number(order.total_amount),
              createdAt: new Date(order.created_at).toISOString(),
              items: order.items.map((item) => ({
                name: item.name,
                quantity: item.quantity,
                unitPriceEur: Number(item.price),
              })),
            })),
          });
        }),
      {
        name: 'get_my_orders',
        description:
          'Read the signed-in customer’s recent orders. This cannot change order status, payment, or stock. There is no user id argument.',
        parameters: ordersSchema,
      },
    ),
  ];

  const names = tools.map((item) => item.metadata.name);
  for (const name of names) {
    if (!ALLOWED_TOOLS.includes(name as (typeof ALLOWED_TOOLS)[number])) {
      throw new Error(`Refusing to register shopping tool ${name}`);
    }
  }

  return tools;
};
