import { pool } from '../db/database';
import { createPaymentIntent } from './../services/payment.service';

export const createOrderQuery = async (
  user_id: number,
  total_amount: number,
  status: string = 'pending',
) => {

  const payment = await createPaymentIntent(total);

  const order = await pool.query(
    `INSERT INTO orders (user_id, total, status, payment_intent_id)
     VALUES ($1, $2, $3, $4)
     RETURNING *`,
    [userId, total, 'pending', payment.id],
  );

  res.json({
    order: order.rows[0],
    clientSecret: payment.client_secret,
  });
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