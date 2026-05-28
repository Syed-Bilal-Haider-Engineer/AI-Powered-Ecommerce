import express from 'express';
import { stripe } from '../config/stripe.config';
import pool from '../db/database';

const stripeRouter = express.Router();

stripeRouter.post(
  '/stripe',
  express.raw({ type: 'application/json' }),
  async (req, res) => {
    const sig = req.headers['stripe-signature'] as string;

    let event;

    try {
      event = stripe.webhooks.constructEvent(
        req.body,
        sig,
        process.env.STRIPE_WEBHOOK_SECRET!,
      );
    } catch (err) {
      return res.status(400).send('Webhook Error');
    }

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
  },
);

export default stripeRouter;