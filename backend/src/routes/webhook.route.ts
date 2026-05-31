import express from 'express';
import { stripe } from '../config/stripe.config.js';
import pool from '../db/database.js';
import { asyncHandler } from './../middlewares/asyncControllerType.middleware.js';
const webhookRoute = express.Router();

webhookRoute.post(
  '/',
  express.raw({ type: 'application/json' }),
  asyncHandler(async (req, res) => {
    const sig = req.headers['stripe-signature'] as string;

    let event;
    event = stripe.webhooks.constructEvent(
      req.body,
      sig,
        process.env.STRIPE_WEBHOOK_SECRET!,
    );

    if (event.type === 'payment_intent.succeeded') {
      const paymentIntent: any = event.data.object;

      await pool.query(
        `UPDATE orders
         SET status = 'paid'
         WHERE payment_intent_id = $1`,
        [paymentIntent.id],
      );
    }

    res.json({ received: true });
  }),
);

export default webhookRoute;