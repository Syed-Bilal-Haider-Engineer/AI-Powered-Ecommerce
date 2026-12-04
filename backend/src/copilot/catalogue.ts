import { pool } from '../db/database.js';
import { ProductSearchService } from '../services/product-search.service.js';
import { copilotLog } from './copilot.logger.js';
import { retrieveProductIds } from './catalogue-index.js';
import type { CatalogueProduct } from './copilot.types.js';

type ProductRow = {
  id: number;
  name: string;
  description: string | null;
  price: string | number;
  stock: number;
  image_url: string | null;
};

const PUBLIC_COLUMNS = `id, name, description, price, stock, image_url`;

export const mapProductRow = (row: ProductRow): CatalogueProduct | null => {
  const id = Number(row.id);
  const price = Number(row.price);
  const stock = Number(row.stock);

  if (!Number.isInteger(id) || id <= 0 || !Number.isFinite(price)) return null;

  return {
    id,
    name: row.name,
    description: row.description ?? '',
    price,
    stock: Number.isFinite(stock) ? Math.max(0, stock) : 0,
    imageUrl: row.image_url,
  };
};

const dedupe = (products: CatalogueProduct[]) => {
  const seen = new Set<number>();
  const unique: CatalogueProduct[] = [];

  for (const product of products) {
    if (seen.has(product.id)) continue;
    seen.add(product.id);
    unique.push(product);
  }

  return unique;
};

export const sanitizeSearchText = (query: string) =>
  query.replace(/[%_]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 200);

export const getProductById = async (productId: number) => {
  const result = await pool.query<ProductRow>(
    `SELECT ${PUBLIC_COLUMNS} FROM products WHERE id = $1`,
    [productId],
  );
  const row = result.rows[0];
  return row ? mapProductRow(row) : null;
};

export const getProductsByIds = async (ids: number[]) => {
  const unique = [...new Set(ids.filter((id) => Number.isInteger(id) && id > 0))];
  if (!unique.length) return [];

  const result = await pool.query<ProductRow>(
    `SELECT ${PUBLIC_COLUMNS} FROM products WHERE id = ANY($1::int[])`,
    [unique],
  );
  const byId = new Map<number, CatalogueProduct>();

  for (const row of result.rows) {
    const product = mapProductRow(row);
    if (product) byId.set(product.id, product);
  }

  return unique.flatMap((id) => {
    const product = byId.get(id);
    return product ? [product] : [];
  });
};

export const listInStock = async (limit: number) => {
  const result = await pool.query<ProductRow>(
    `SELECT ${PUBLIC_COLUMNS}
     FROM products
     WHERE stock > 0
     ORDER BY created_at DESC
     LIMIT $1`,
    [limit],
  );

  return result.rows.flatMap((row) => {
    const product = mapProductRow(row);
    return product ? [product] : [];
  });
};

const lexicalSearch = async (query: string, limit: number) => {
  try {
    const result = await ProductSearchService(query);
    return (result.data as ProductRow[])
      .flatMap((row) => {
        const product = mapProductRow(row);
        return product ? [product] : [];
      })
      .slice(0, limit);
  } catch (error) {
    copilotLog.error('lexical_search_failed', {
      message: error instanceof Error ? error.message : 'unknown',
    });

    const result = await pool.query<ProductRow>(
      `SELECT ${PUBLIC_COLUMNS}
       FROM products
       WHERE name ILIKE $1 OR description ILIKE $1
       ORDER BY created_at DESC
       LIMIT $2`,
      [`%${query}%`, limit],
    );

    return result.rows.flatMap((row) => {
      const product = mapProductRow(row);
      return product ? [product] : [];
    });
  }
};

const isBroadShoppingQuery = (query: string) =>
  /\b(recommend|suggestion|suggest|gift|ideas?|in stock|what do you (have|sell)|show me|browse|catalogue|catalog|compare)\b/i.test(
    query,
  );

export const storeNotesFor = (query: string) => {
  const notes: string[] = [];

  if (/return|refund/i.test(query)) {
    notes.push('No return policy is published in the catalogue. Do not invent a return window.');
  }
  if (/ship|deliver/i.test(query)) {
    notes.push('Shipping is free at checkout.');
  }
  if (/pay|stripe|checkout/i.test(query)) {
    notes.push(
      'Payment is completed on the checkout page with Stripe. The assistant cannot mark an order paid, issue a refund, or change a price.',
    );
  }
  if (/\bstock\b/i.test(query)) {
    notes.push('Stock figures come from the catalogue. The assistant cannot change stock.');
  }
  if (/\bcart\b/i.test(query)) {
    notes.push(
      'Cart changes stay pending until the customer approves them. Approval does not reserve stock or create a payment.',
    );
  }

  return notes;
};

export const searchCatalogue = async (query: string, limit = 6) => {
  const clean = sanitizeSearchText(query);
  const capped = Math.min(Math.max(limit, 1), 8);
  const notes = storeNotesFor(clean);

  if (!clean) {
    return { products: [] as CatalogueProduct[], notes, retrieval: 'lexical' as const };
  }

  const [lexical, semanticIds] = await Promise.all([
    lexicalSearch(clean, capped),
    retrieveProductIds(clean),
  ]);
  const semantic = await getProductsByIds(semanticIds);
  const products = dedupe([...lexical, ...semantic]).slice(0, capped);

  if (products.length) {
    return {
      products,
      notes,
      retrieval: semantic.length ? ('hybrid' as const) : ('lexical' as const),
    };
  }

  if (isBroadShoppingQuery(clean)) {
    return {
      products: await listInStock(capped),
      notes,
      retrieval: 'catalogue' as const,
    };
  }

  return { products: [] as CatalogueProduct[], notes, retrieval: 'lexical' as const };
};

export const describeCart = async (items: { id: string | number; qty: number }[]) => {
  if (!items.length) return 'The cart is empty.';

  const ids = items
    .map((item) => Number(item.id))
    .filter((id) => Number.isInteger(id) && id > 0);
  const products = await getProductsByIds(ids);
  const byId = new Map(products.map((product) => [product.id, product]));

  return items
    .slice(0, 30)
    .map((item) => {
      const product = byId.get(Number(item.id));
      if (!product) {
        return `- Product ${String(item.id)} is not in the catalogue and must be ignored.`;
      }

      return `- ${product.name} (id ${product.id}), quantity ${item.qty}, catalogue price EUR ${product.price.toFixed(2)}, stock ${product.stock}`;
    })
    .join('\n');
};

export const productFact = (product: CatalogueProduct) => ({
  id: product.id,
  name: product.name,
  description: product.description.slice(0, 800),
  priceEur: product.price,
  stock: product.stock,
  inStock: product.stock > 0,
  href: `/products/${product.id}`,
});
