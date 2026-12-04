import express, { Request, Response, NextFunction } from 'express';
import cookieParser from 'cookie-parser';
import helmet from 'helmet';
import cors from 'cors';
import dotenv from 'dotenv';
import { ensureDatabaseConnection } from './db/database.js';
import authRoutes from './routes/auth.route.js';
import authMiddleware from './middlewares/auth.middleware.js';
import productRoutes from './routes/product.route.js';
import orderRoutes from './routes/order.route.js';
import chatbotRoutes from './routes/chatbot.route.js';
import copilotRoutes from './routes/copilot.route.js';
import copilotRateLimit from './middlewares/copilot-rate-limit.middleware.js';
import { optionalAuthMiddleware } from './middlewares/optional-auth.middleware.js';
import webhookRoute from './routes/webhook.route.js';
import userRoutes from './routes/user.route.js';
import { errorHandler } from './middlewares/errorHandler.middleware.js';

dotenv.config({ path: '.env' });

const app = express();
const BASE_PATH = process.env.BASE_PATH || process.env.BASE_URL || '/api';
const PORT = Number(process.env.PORT || 5000);

const configuredOrigins = (process.env.FRONTEND_ORIGIN || process.env.CORS_ORIGINS || '')
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean);

const allowedOrigins = new Set([
  'http://localhost:3000',
  'http://localhost:3001',
  'https://firefleeb-webshop.vercel.app',
  ...configuredOrigins,
]);

const isAllowedOrigin = (origin?: string) => {
  if (!origin) return true;
  if (allowedOrigins.has(origin)) return true;

  // Allows Vercel preview deployments while still rejecting random origins.
  return /^https:\/\/[a-z0-9-]+\.vercel\.app$/i.test(origin);
};

const corsOptions: cors.CorsOptions = {
  origin: (origin, callback) => {
    if (isAllowedOrigin(origin)) {
      return callback(null, true);
    }

    return callback(new Error(`Not allowed by CORS: ${origin}`));
  },
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'Accept', 'Origin', 'X-Requested-With'],
};

app.use(cookieParser());
app.use(cors(corsOptions));
app.options(/.*/, cors(corsOptions));

// Stripe webhook must receive the raw body, so it is mounted before JSON parsing.
app.use(`${BASE_PATH}/webhooks/stripe`, ensureDatabaseConnection, webhookRoute);
// Backward-compatible alias for the previous endpoint.
app.use(`${BASE_PATH}/webhook`, ensureDatabaseConnection, webhookRoute);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(helmet());

app.get('/health', (_req: Request, res: Response) => {
  res.status(200).json({
    status: 'healthy',
    uptime: process.uptime(),
    timestamp: Date.now(),
    environment: process.env.NODE_ENV || 'development',
  });
});

app.get(`${BASE_PATH}/health`, (_req: Request, res: Response) => {
  res.status(200).json({
    status: 'healthy',
    uptime: process.uptime(),
    timestamp: Date.now(),
    environment: process.env.NODE_ENV || 'development',
  });
});

app.use(`${BASE_PATH}/auth`, ensureDatabaseConnection, authRoutes);
app.use(`${BASE_PATH}/products`, ensureDatabaseConnection, productRoutes);
app.use(`${BASE_PATH}/orders`, ensureDatabaseConnection, authMiddleware, orderRoutes);
app.use(`${BASE_PATH}/users`, ensureDatabaseConnection, authMiddleware, userRoutes);
app.use(`${BASE_PATH}/chat`,ensureDatabaseConnection, chatbotRoutes);
app.use(
  `${BASE_PATH}/copilot`,
  ensureDatabaseConnection,
  copilotRateLimit,
  optionalAuthMiddleware,
  copilotRoutes,
);

// Backward-compatible aliases for old frontend builds. New code uses plural REST resources.
app.use(`${BASE_PATH}/order`, ensureDatabaseConnection, authMiddleware, orderRoutes);
app.use(`${BASE_PATH}/user`, ensureDatabaseConnection, authMiddleware, userRoutes);

app.use((_req: Request, res: Response) => {
  res.status(404).json({ message: 'Route not found' });
});

app.use((error: unknown, req: Request, res: Response, next: NextFunction) => {
  errorHandler(error, req, res, next);
});

app.listen(PORT, (error?: unknown) => {
  if (!error) {
    console.log(`Server is running on port ${PORT}`);
  } else {
    console.error('Error occurred, server cannot start', error);
  }
});
