import { Redis } from 'ioredis';

const redis = new Redis(process.env.REDIS_URL || 'redis://localhost:6379');

export class CacheService {
  static async getCachedAnswer(notebookId: string, prompt: string) {
    const key = `qa:${notebookId}:${prompt}`;
    return await redis.get(key);
  }

  static async setCachedAnswer(notebookId: string, prompt: string, answer: string) {
    const key = `qa:${notebookId}:${prompt}`;
    await redis.set(key, answer, 'EX', 3600 * 24);
  }
}
