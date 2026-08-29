import pool from '../db/database.js';
export const productSearchModel = async (query) => {
    const normalizedQuery = query.trim().toLowerCase();
    const result = await pool.query(`
      SELECT *
      FROM products
      WHERE search_product @@ plainto_tsquery($1)
      ORDER BY ts_rank(search_product, plainto_tsquery($1)) DESC
      LIMIT 20
      `, [normalizedQuery]);
    return {
        data: result.rows,
    };
};
//# sourceMappingURL=product-search.model.js.map