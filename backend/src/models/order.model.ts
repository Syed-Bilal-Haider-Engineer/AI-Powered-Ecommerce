import { pool } from '../db/database.js';
import { Order } from '../types/type.js';

export const createOrderQuery = async (
  user_id: number,
  total_amount: number,
  status: string = 'pending',
  payment_intent_id?: string,
) => {

  const order = await pool.query(
    `INSERT INTO orders (user_id, total_amount, status, payment_intent_id)
   VALUES ($1, $2, $3, $4)
   RETURNING *`,
    [user_id, total_amount, status, payment_intent_id],
  );

  
  return  order.rows[0];
};

export const createOrderItemQuery = async (
  order_id: number,
  product_id: number,
  quantity: number,
  price: number,
) => {

  const result = await pool.query(
    `
      INSERT INTO order_items (
        order_id,
        product_id,
        quantity,
        price
      )
      VALUES ($1, $2, $3, $4)
      RETURNING *
    `,
    [
      order_id,
      product_id,
      quantity,
      price,
    ],
  );

  return result.rows[0];
};

export const getOrderCurrentUserQuery = async (userId: number) => {
  const result = await pool.query(
    `
    SELECT 
      ord.id AS order_id,
      ord.total_amount,
      ord.status,
      ord.created_at,

      order_items.id AS order_item_id,
      order_items.quantity,
      order_items.price,

      products.id AS product_id,
      products.name,
      products.description,
      products.image_url

    FROM orders ord
    JOIN order_items ON order_items.order_id = ord.id
    JOIN products ON products.id = order_items.product_id
    WHERE ord.user_id = $1
    ORDER BY ord.created_at DESC
    `,
    [userId]
  );

  const ordersMap = new Map<number, Order>();

  result.rows.forEach((row) => {
    if (!ordersMap.has(row.order_id)) {
      ordersMap.set(row.order_id, {
        order_id: row.order_id,
        total_amount: row.total_amount,
        status: row.status,
        created_at: row.created_at,
        items: []
      });
    }

    const order = ordersMap.get(row.order_id)!;

    order.items.push({
      order_item_id: row.order_item_id,
      product_id: row.product_id,
      name: row.name,
      description: row.description,
      quantity: row.quantity,
      price: row.price,
      image_url: row.image_url
    });
  });

  return Array.from(ordersMap.values());
};

export const getOrdersQuery = async () => {

  const result = await pool.query(`
    SELECT *
    FROM orders
    ORDER BY created_at DESC
  `);

  return result.rows;
};

export const getOrderByIdQuery = async (
  id: number,
) => {

  const result = await pool.query(
    `
      SELECT *
      FROM orders
      WHERE id = $1
    `,
    [id],
  );

  return result.rows[0];
};

export const getOrderItemsByOrderIdQuery =
  async (order_id: number) => {

    const result = await pool.query(
      `
        SELECT
          oi.id,
          oi.quantity,
          oi.price,
          p.name,
          p.description
        FROM order_items oi
        JOIN products p
        ON oi.product_id = p.id
        WHERE oi.order_id = $1
      `,
      [order_id],
    );

    return result.rows;
  };