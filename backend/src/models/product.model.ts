import { pool } from "../db/database";

export const createProductQuery = async (
  name: string,
  description: string,
  price: number,
  stock: number
) => {

  const query = `
    INSERT INTO products (
      name,
      description,
      price,
      stock
    )
    VALUES ($1, $2, $3, $4)
    RETURNING *
  `;

  const result = await pool.query(query, [
    name,
    description,
    price,
    stock,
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
  id: number
) => {

  const result = await pool.query(
    `
      SELECT *
      FROM products
      WHERE id = $1
    `,
    [id]
  );

  return result.rows[0];
};

export const updateProductQuery = async (
  id: number,
  name: string,
  description: string,
  price: number,
  stock: number
) => {

  const result = await pool.query(
    `
      UPDATE products
      SET
        name = $1,
        description = $2,
        price = $3,
        stock = $4
      WHERE id = $5
      RETURNING *
    `,
    [name, description, price, stock, id]
  );

  return result.rows[0];
};

export const deleteProductQuery = async (
  id: number
) => {

  await pool.query(
    `
      DELETE FROM products
      WHERE id = $1
    `,
    [id]
  );
};