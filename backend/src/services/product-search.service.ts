import { pool } from '../db/database.js';


export const ProductSearchService= async (query: string) =>  {
  const result = await pool.query(
    `
      SELECT *
      FROM products
      WHERE search_product @@ plainto_tsquery($1)
      ORDER BY ts_rank(search_product, plainto_tsquery($1)) DESC
      LIMIT 20
      `,
    [query.trim()],
  );

  return {
    source: 'db',
    data: result.rows,
  };
};
