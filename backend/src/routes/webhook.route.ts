import express from 'express';
import { stripe } from '../config/stripe.config.js';
import pool from '../db/database.js';
import { asyncHandler } from './../middlewares/asyncControllerType.middleware.js';
import cacheService from '../cache/cache.service.js';
import { CACHE_KEYS } from '../constants/cache.keys.js';
const webhookRoute = express.Router();

webhookRoute.post(
  '/',
  express.raw({ type: 'application/json' }),
  asyncHandler(async (req, res) => {
    const sig = req.headers['stripe-signature'] as string;
    const event = stripe.webhooks.constructEvent(
      req.body,
      sig,
      process.env.STRIPE_WEBHOOK_SECRET!,
    );

    if (event.type === 'payment_intent.succeeded') {
      const paymentIntent: any = event.data.object;
      await pool.query(
        `UPDATE orders
        SET status = 'paid'
        WHERE payment_intent_id = $1 `,
        [paymentIntent.id],
      );

      await pool.query(
        ` UPDATE products p
        SET stock = p.stock - oi.quantity
        FROM order_items oi
        JOIN orders o ON o.id = oi.order_id
        WHERE o.payment_intent_id = $1
          AND p.id = oi.product_id`,
        [paymentIntent.id],
      );
    }
    await cacheService.del(CACHE_KEYS.PRODUCTS_ALL);
    return res.json({ received: true });
  }),
);

export default webhookRoute;
