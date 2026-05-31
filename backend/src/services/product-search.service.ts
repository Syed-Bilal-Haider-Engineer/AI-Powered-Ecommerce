import { pool } from '../db/database.js';
import cacheService from '../cache/cache.service.js';

export const ProductSearchService= async (query: string) =>  {
  const normalizedQuery = query.trim().toLowerCase();

  const cacheKey = `search:products:${normalizedQuery}`;

  // 1. Check cache first
  const cached = await cacheService.get<any[]>(cacheKey);

  if (cached) {
    return {
      source: 'cache',
      data: cached,
    };
  }

  // 2. PostgreSQL full-text search
  const result = await pool.query(
    `
      SELECT *
      FROM products
      WHERE search_vector @@ plainto_tsquery($1)
      ORDER BY ts_rank(search_vector, plainto_tsquery($1)) DESC
      LIMIT 20
      `,
    [normalizedQuery],
  );

  // 3. Save to cache (TTL 2 min)
  await cacheService.set(cacheKey, result.rows, 120);

  return {
    source: 'db',
    data: result.rows,
  };
};
