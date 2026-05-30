import express from 'express';
import { Request, Response, NextFunction } from 'express';
import rateLimit from 'express-rate-limit';
import cookieParser from 'cookie-parser';
import helmet from 'helmet';
import jwt from 'jsonwebtoken';
import cors from 'cors';
import dotenv from 'dotenv';
import { ensureDatabaseConnection } from './src/db/database';
import authRoutes from './src/routes/auth.route';
import authMiddleware from './src/middlewares/auth.middleware';
import productRoutes from './src/routes/product.route';
import orderRoutes from './src/routes/order.route';
import rateLimter from './src/middlewares/ratelimiter.middleware';
import stripeRouter from './src/routes/webhook.route';
import userRoutes from './src/routes/user.route';

dotenv.config({ path: '.env' });

const app = express();
const BASE_URL = process.env.BASE_URL || '/api';

const PORT = 8000;
const router = express.Router();
const allowedOrigins = new Set(
  [
    'http://localhost:5173',
    'http://localhost:3001/'
    'http://localhost:3000/',
    process.env.FRONTEND_ORIGIN,
  ].filter(Boolean),
);

app.use(cookieParser());

const corsOptions = {
  origin: (
    origin: string | undefined,
    callback: (err: Error | null, allow?: boolean) => void,
  ) => {
    if (!origin) {
      return callback(null, true);
    }

    if (allowedOrigins.has(origin)) {
      return callback(null, true);
    }

    callback(new Error(`Not allowed by CORS: ${origin}`));
  },
  credentials: true,
};

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use((req: Request, res: Response, next: NextFunction) => {
  const origin = req.headers.origin;

  if (origin && allowedOrigins.has(origin)) {
    res.header('Access-Control-Allow-Origin', origin);
    res.header('Access-Control-Allow-Credentials', 'true');
    res.header(
      'Access-Control-Allow-Methods',
      'GET, POST, PUT, DELETE, OPTIONS, PATCH',
    );
    res.header(
      'Access-Control-Allow-Headers',
      'Content-Type, Authorization, Accept, Origin, X-Requested-With',
    );
    res.header('Vary', 'Origin');
  }

  next();
});

app.use(cors(corsOptions));

app.use(helmet());

app.get('/health', (req: Request, res:Response) => {
  const healthcheck = {
    status: 'healthy',
    uptime: process.uptime(),
    timestamp: Date.now(),
    environment: 'development',
  };

  res.status(200).json(healthcheck);
});

app.use(`${BASE_URL}/auth`,ensureDatabaseConnection,authRoutes);
app.use(`${BASE_URL}/products`, ensureDatabaseConnection, productRoutes);
app.use(`${BASE_URL}/orders`, ensureDatabaseConnection, authMiddleware, orderRoutes);
app.use(`${BASE_URL}/webhook`, ensureDatabaseConnection, stripeRouter);
app.use(`${BASE_URL}/user`, ensureDatabaseConnection, authMiddleware, userRoutes);

app.listen(PORT, (error: unknown) =>{
  if(!error)
  {
    console.log('Server is Successfully Running and App is listening on port '+ PORT);
  }
  else {
    console.log('Error occurred, server can\'t start', error);
  }
},
);