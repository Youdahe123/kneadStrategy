import Redis from 'ioredis';
import fs from 'fs';
import crypto from 'crypto';

export class RedisService {
  private static instance: RedisService;
  private client: Redis;
  private readonly TOKEN_TTL = 100; //15 minutes 
  private readonly MAX_RETRIES = 3; // unsure if this should be increased to 5 or 10, but we'll keep it at 3 for now
  private readonly RETRY_DELAY = 1000; // this is actually 1000 milliseconds

  private constructor() {
    const redisPassword = fs.readFileSync('/run/secrets/REDIS_PASSWORD', 'utf-8').trim();
    
    this.client = new Redis({
      host: 'engine_redis',
      port: 6379,
      password: redisPassword,
      retryStrategy: (times) => {
        const delay = Math.min(times * 50, 2000);
        return delay;
      }
    });

    this.client.on('error', (err) => {
      console.error('Redis Client Error:', err);
    });

    this.client.on('connect', () => {
      console.log('Successfully connected to Redis');
    });
  }

  public static getInstance(): RedisService {
    if (!RedisService.instance) {
      RedisService.instance = new RedisService();
    }
    return RedisService.instance;
  }

  private async retryOperation<T>(
    operation: () => Promise<T>,
    retries = this.MAX_RETRIES
  ): Promise<T> {
    try {
      return await operation();
    } catch (error) {
      if (retries > 0) {
        console.log(`Retrying operation, ${retries} attempts remaining`);
        await new Promise(resolve => setTimeout(resolve, this.RETRY_DELAY));
        return this.retryOperation(operation, retries - 1);
      }
      throw error;
    }
  }

  private hashToken(token: string): string {
    return crypto.createHash('sha256').update(token).digest('hex');
  }

  private getAlpacaMapKey(token: string): string {
    const hashedToken = this.hashToken(token);
    return `auth:map:${hashedToken}`;
  }

  public async storeTokenMapping(token: string, alpacaId: string): Promise<void> {
    try {
      await this.retryOperation(async () => {
        const mapKey = this.getAlpacaMapKey(token);

        const result = await this.client
          .multi()
          .set(mapKey, alpacaId)
          .expire(mapKey, this.TOKEN_TTL)
          .exec();

        if (!result) {
          throw new Error('Failed to store token mapping in Redis');
        }

        console.log('Token mapping stored successfully');
      });
    } catch (error) {
      console.error('Error storing token mapping with retries:', error);
      throw error;
    }
  }

  public async getAlpacaIdFromToken(token: string): Promise<string | null> {
    const key = this.getAlpacaMapKey(token);
    
    try {
      return await this.retryOperation(async () => {
        const alpacaId = await this.client.get(key);
        if (alpacaId) {
          const ttl = await this.client.ttl(key);
          console.log('Token mapping retrieved successfully');
        }
        return alpacaId;
      });
    } catch (error) {
      console.error('Error retrieving alpaca ID with retries:', error);
      throw error;
    }
  }

  public async removeTokenMapping(token: string): Promise<void> {
    try {
      await this.retryOperation(async () => {
        const mapKey = this.getAlpacaMapKey(token);
        await this.client.del(mapKey);
        console.log('Token mapping removed successfully');
      });
    } catch (error) {
      console.error('Error removing token mapping with retries:', error);
      throw error;
    }
  }
} 