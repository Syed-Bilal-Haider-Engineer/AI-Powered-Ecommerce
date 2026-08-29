import redisClient from '../config/redis.config.js';
class CacheService {
    isReady() {
        return redisClient.isOpen;
    }
    async get(key) {
        try {
            if (!this.isReady())
                return null;
            const data = await redisClient.get(key);
            return data ? JSON.parse(data) : null;
        }
        catch (error) {
            console.warn(`Cache get skipped for ${key}:`, error);
            return null;
        }
    }
    async set(key, value, ttl = 60) {
        try {
            if (!this.isReady())
                return;
            await redisClient.setEx(key, ttl, JSON.stringify(value));
        }
        catch (error) {
            console.warn(`Cache set skipped for ${key}:`, error);
        }
    }
    async del(key) {
        try {
            if (!this.isReady())
                return;
            await redisClient.del(key);
        }
        catch (error) {
            console.warn(`Cache delete skipped for ${key}:`, error);
        }
    }
    async delByPattern(pattern) {
        try {
            if (!this.isReady())
                return;
            const keys = await redisClient.keys(pattern);
            if (keys.length > 0) {
                await redisClient.del(keys);
            }
        }
        catch (error) {
            console.warn(`Cache pattern delete skipped for ${pattern}:`, error);
        }
    }
    async flush() {
        try {
            if (!this.isReady())
                return;
            await redisClient.flushAll();
        }
        catch (error) {
            console.warn('Cache flush skipped:', error);
        }
    }
}
export default new CacheService();
//# sourceMappingURL=cache.service.js.map