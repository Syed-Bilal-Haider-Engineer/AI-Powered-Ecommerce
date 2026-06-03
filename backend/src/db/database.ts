import { Pool } from 'pg';
import dotenv from 'dotenv';
import { Request,Response } from 'express';
import { NextFunction } from 'express';
import { HTTPSTATUS } from './../config/http.config.js';
import { connectRedis } from '../config/redis.config.js';

dotenv.config();

// Hardcoded connection parameters — not suitable for production
// export const pool = new Pool({
//   max: 20,
//   idleTimeoutMillis: 30000,
//   connectionTimeoutMillis: 2000,
//   host: process.env.DB_HOST,
//   port: Number(process.env.DB_PORT),
//   user: process.env.DB_USER,
//   password: process.env.DB_PASSWORD,
//   database: process.env.DB_NAME,
// });

// ✅ Uses DATABASE_URL — works with Neon
export const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: process.env.NODE_ENV === 'production'
    ? { rejectUnauthorized: false }
    : false,
});

export const ensureDatabaseConnection = async (
  _req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const result = await pool.query('SELECT NOW()');
    console.log('DB Connected successfully at:', result.rows[0].now);
    connectRedis();
    next(); 
  } catch (error) {
    console.error('DB Connection Failed:', error);
    res.status(HTTPSTATUS.INTERNAL_SERVER_ERROR).json({ 
      success: false, 
      message: 'Database connection could not be established.', 
    });
  }
};

export default pool;