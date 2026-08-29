import { pool } from '../db/database.js';
export const ProductSearchService = async (query) => {
    const normalizedQuery = query.trim();
    const result = await pool.query(`
      SELECT *
      FROM products
      WHERE
        search_product @@ plainto_tsquery('english', $1)
        OR name ILIKE $2
        OR description ILIKE $2
      ORDER BY
        CASE WHEN search_product @@ plainto_tsquery('english', $1) THEN 0 ELSE 1 END,
        ts_rank(COALESCE(search_product, to_tsvector('english', '')), plainto_tsquery('english', $1)) DESC,
        created_at DESC
      LIMIT 50
    `, [normalizedQuery, `%${normalizedQuery}%`]);
    return {
        source: 'db',
        data: result.rows,
    };
};
//# sourceMappingURL=product-search.service.js.map