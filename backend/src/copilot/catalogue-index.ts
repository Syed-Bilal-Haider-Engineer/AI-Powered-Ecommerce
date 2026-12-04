import { Document, Settings, VectorStoreIndex } from 'llamaindex';
import { GEMINI_MODEL, GeminiEmbedding, gemini } from '@llamaindex/google';
import { pool } from '../db/database.js';
import { copilotLog } from './copilot.logger.js';

const STORE_KNOWLEDGE = `
Store knowledge for the shopping copilot:
Prices are in EUR and come from the product catalogue.
The assistant cannot change a price, a stock count, or an order status.
The shopping cart lives in the customer's browser until checkout.
A cart change requested in chat is only a proposal until the customer approves it.
Approving a cart change does not reserve stock and does not create a Stripe payment.
Checkout uses Stripe. An order becomes paid only after Stripe confirms the payment.
Shipping shown at checkout is free.
No return policy is published in the catalogue.
`.trim();

let configured = false;
let cachedIndex: VectorStoreIndex | null = null;
let cachedFingerprint = '';
let inflight: Promise<VectorStoreIndex | null> | null = null;
let retryAfter = 0;

const apiKey = () => process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY || '';

export const isCopilotConfigured = () => apiKey().length > 0;

export const copilotModelName = () => {
  const requested = process.env.COPILOT_MODEL;
  const models = Object.values(GEMINI_MODEL);
  if (requested && models.includes(requested as GEMINI_MODEL)) {
    return requested as GEMINI_MODEL;
  }

  return GEMINI_MODEL.GEMINI_2_5_FLASH_LATEST;
};

export const configureLlamaIndex = () => {
  const key = apiKey();
  if (!key) {
    throw new Error('GEMINI_API_KEY is not configured');
  }

  const llm = gemini({
    model: copilotModelName(),
    apiKey: key,
    temperature: 0.2,
  });

  if (!configured) {
    Settings.llm = llm;
    Settings.embedModel = new GeminiEmbedding({
      model: 'gemini-embedding-001' as never,
      apiKey: key,
    });
    configured = true;
  }

  return llm;
};

const loadIndexRows = async () => {
  const result = await pool.query<{
    id: number;
    name: string;
    description: string | null;
    price: string | number;
    stock: number;
  }>(
    `SELECT id, name, description, price, stock
     FROM products
     ORDER BY created_at DESC
     LIMIT 100`,
  );

  return result.rows.map((row) => ({
    id: Number(row.id),
    name: row.name,
    description: row.description ?? '',
    price: Number(row.price),
    stock: Number(row.stock),
  }));
};

const readFingerprint = async () => {
  const result = await pool.query<{ count: number; stamp: string }>(
    `SELECT COUNT(*)::int AS count, COALESCE(MAX(updated_at)::text, '') AS stamp FROM products`,
  );
  const row = result.rows[0];
  return `${row?.count ?? 0}:${row?.stamp ?? ''}`;
};

const buildIndex = async (fingerprint: string) => {
  configureLlamaIndex();
  const products = await loadIndexRows();
  const documents = [
    new Document({
      text: STORE_KNOWLEDGE,
      id_: 'store-knowledge',
      metadata: { kind: 'policy' },
    }),
    ...products.map(
      (product) =>
        new Document({
          text: [
            `Product ID: ${product.id}`,
            `Name: ${product.name}`,
            `Price EUR: ${product.price.toFixed(2)}`,
            `Stock: ${product.stock}`,
            `Description: ${product.description || 'No description has been published.'}`,
          ].join('\n'),
          id_: `product-${product.id}`,
          metadata: {
            productId: String(product.id),
            name: product.name,
          },
        }),
    ),
  ];

  const index = await VectorStoreIndex.fromDocuments(documents);
  cachedIndex = index;
  cachedFingerprint = fingerprint;
  copilotLog.info('catalogue_index_built', { products: products.length });
  return index;
};

const getIndex = async () => {
  if (!isCopilotConfigured() || Date.now() < retryAfter) return cachedIndex;

  const fingerprint = await readFingerprint();
  if (cachedIndex && cachedFingerprint === fingerprint) return cachedIndex;
  if (inflight) return inflight;

  inflight = buildIndex(fingerprint)
    .catch((error: unknown) => {
      cachedIndex = null;
      cachedFingerprint = '';
      retryAfter = Date.now() + 60_000;
      copilotLog.error('catalogue_index_failed', {
        message: error instanceof Error ? error.message : 'unknown',
      });
      return null;
    })
    .finally(() => {
      inflight = null;
    });

  return inflight;
};

const readProductId = (metadata: Record<string, unknown> | undefined) => {
  const raw = metadata?.productId;
  const id = typeof raw === 'string' || typeof raw === 'number' ? Number(raw) : Number.NaN;
  return Number.isInteger(id) && id > 0 ? id : null;
};

export const retrieveProductIds = async (query: string) => {
  try {
    const index = await getIndex();
    if (!index) return [];

    const nodes = await index.asRetriever({ similarityTopK: 6 }).retrieve({ query });
    const ids: number[] = [];

    for (const item of nodes) {
      const metadata = item.node.metadata as Record<string, unknown> | undefined;
      const id = readProductId(metadata);
      if (id && !ids.includes(id)) ids.push(id);
    }

    return ids;
  } catch (error) {
    copilotLog.error('semantic_retrieval_failed', {
      message: error instanceof Error ? error.message : 'unknown',
    });
    return [];
  }
};
