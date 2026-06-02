import redisClient from "../config/redis.config.js";

class CacheService {
  async get<T>(key: string): Promise<T | null> {
    const data = await redisClient.get(key);

    if (!data) return null;

    return JSON.parse(data) as T;
  }

  async set(key: string, value: any, ttl: number = 60) {
    await redisClient.setEx(key, ttl, JSON.stringify(value));
  }

  async del(key: string) {
    await redisClient.del(key);
  }

  async delByPattern(pattern: string) {
    const keys = await redisClient.keys(pattern);

    if (keys.length > 0) {
      await redisClient.del(keys);
    }
  }

  async flush() {
    await redisClient.flushAll();

  }
}

export default new CacheService();