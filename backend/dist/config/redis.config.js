import { createClient } from 'redis';
const redisClient = createClient({
    url: process.env.REDIS_URL || 'redis://localhost:6379',
});
redisClient.on('error', (err) => {
    console.error('Redis Error:', err);
});
export const connectRedis = async () => {
    try {
        if (redisClient.isOpen) {
            console.log('Redis already connected');
            return;
        }
        await redisClient.connect();
        console.log('Redis connected');
    }
    catch (error) {
        console.error('Redis connection failed:', error);
    }
};
export default redisClient;
//# sourceMappingURL=redis.config.js.map