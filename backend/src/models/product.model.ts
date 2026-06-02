import { pool } from '../db/database.js';

export const createProductQuery = async (
  name: string,
  description: string,
  price: number,
  stock: number,
  image_url: string,
  image_public_id: string,
) => {

  const query = `
    INSERT INTO products (
      name,
      description,
      price,
      stock,
      image_url,
      image_public_id
    )
    VALUES ($1, $2, $3, $4, $5, $6)
    RETURNING *
  `;

  const result = await pool.query(query, [
    name,
    description,
    price,
    stock,
    image_url,
    image_public_id,
  ]);

  return result.rows[0];
};

export const getAllProductsQuery = async () => {
  const result = await pool.query(`
    SELECT *
    FROM products
    ORDER BY created_at DESC
  `);

  return result.rows;
};

export const getProductByIdQuery = async (
  id: number,
) => {

  const result = await pool.query(
    `
      SELECT *
      FROM products
      WHERE id = $1
    `,
    [id],
  );

  return result.rows[0];
};
export const updateProductQuery = async (
  id: number,
  name: string,
  description: string,
  price: number,
  stock: number,
  image_url?: string,
  image_public_id?: string,
) => {
  const result = await pool.query(
    `
      UPDATE products
      SET
        name = $1,
        description = $2,
        price = $3,
        stock = $4,
        image_url = COALESCE($5, image_url),
        image_public_id = COALESCE($6, image_public_id)
      WHERE id = $7
      RETURNING *
    `,
    [name, description, price, stock, image_url || null, image_public_id || null, id],
  );

  return result.rows[0];
};

export const deleteProductQuery = async (
  id: number,
) => {

  await pool.query(
    `
      DELETE FROM products
      WHERE id = $1
    `,
    [id],
  );
};