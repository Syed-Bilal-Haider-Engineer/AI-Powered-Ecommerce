import { Pool } from 'pg';
import dotenv from 'dotenv';
import { HTTPSTATUS } from './../config/http.config.js';
import { connectRedis } from '../config/redis.config.js';
dotenv.config();
const isProduction = process.env.NODE_ENV === 'production';
const databaseConfig = process.env.DATABASE_URL
    ? {
        connectionString: process.env.DATABASE_URL,
        max: 20,
        idleTimeoutMillis: 30000,
        connectionTimeoutMillis: 5000,
        ...(isProduction ? { ssl: { rejectUnauthorized: false } } : {}),
    }
    : {
        max: 20,
        idleTimeoutMillis: 30000,
        connectionTimeoutMillis: 5000,
        host: process.env.DB_HOST,
        port: Number(process.env.DB_PORT || 5432),
        user: process.env.DB_USER,
        password: process.env.DB_PASSWORD,
        database: process.env.DB_NAME,
    };
export const pool = new Pool(databaseConfig);
let databaseChecked = false;
let redisStarted = false;
export const ensureDatabaseConnection = async (_req, res, next) => {
    try {
        if (!databaseChecked) {
            await pool.query('SELECT 1');
            databaseChecked = true;
        }
        if (!redisStarted) {
            redisStarted = true;
            void connectRedis();
        }
        next();
    }
    catch (error) {
        console.error('DB Connection Failed:', error);
        res.status(HTTPSTATUS.INTERNAL_SERVER_ERROR).json({
            success: false,
            message: 'Database connection could not be established.',
        });
    }
};
export default pool;
//# sourceMappingURL=database.js.map