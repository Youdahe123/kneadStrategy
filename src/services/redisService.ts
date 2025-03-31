import Redis from 'ioredis';
import fs from 'fs';

export class RedisService {
  private static instance: RedisService;
  private client: Redis;
  private readonly TOKEN_TTL = 900; //15 minutes 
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

  private getTokenKey(email: string): string {
    return `auth:token:${email}`;
  }

  private getAlpacaIdKey(email: string): string {
    return `auth:alpaca:${email}`;
  }

  public async storeUserData(email: string, token: string, alpacaId: string): Promise<void> {
    try {
      await this.retryOperation(async () => {
        const tokenKey = this.getTokenKey(email);
        const alpacaKey = this.getAlpacaIdKey(email);

        const result = await this.client
          .multi()
          .set(tokenKey, token)
          .expire(tokenKey, this.TOKEN_TTL)
          .set(alpacaKey, alpacaId)
          .expire(alpacaKey, this.TOKEN_TTL)
          .exec();

        if (!result) {
          throw new Error('Failed to store user data in Redis');
        }

        console.log(`User data stored for ${email} with TTL ${this.TOKEN_TTL}s`);
      });
    } catch (error) {
      console.error('Error storing user data with retries:', error);
      throw error;
    }
  }

  public async getTokenForUser(email: string): Promise<string | null> {
    const key = this.getTokenKey(email);
    
    try {
      return await this.retryOperation(async () => {
        const token = await this.client.get(key);
        if (token) {
          const ttl = await this.client.ttl(key);
          console.log(`Retrieved token for ${email}, TTL: ${ttl}s`);
        } else {
          console.log(`No token found for ${email}`);
        }
        return token;
      });
    } catch (error) {
      console.error('Error retrieving token with retries:', error);
      throw error;
    }
  }

  public async getAlpacaIdForUser(email: string): Promise<string | null> {
    const key = this.getAlpacaIdKey(email);
    
    try {
      return await this.retryOperation(async () => {
        const alpacaId = await this.client.get(key);
        if (alpacaId) {
          const ttl = await this.client.ttl(key);
          console.log(`Retrieved Alpaca ID for ${email}, TTL: ${ttl}s`);
        } else {
          console.log(`No Alpaca ID found for ${email}`);
        }
        return alpacaId;
      });
    } catch (error) {
      console.error('Error retrieving Alpaca ID with retries:', error);
      throw error;
    }
  }

  public async removeUserData(email: string): Promise<void> {
    try {
      await this.retryOperation(async () => {
        const tokenKey = this.getTokenKey(email);
        const alpacaKey = this.getAlpacaIdKey(email);

        await this.client
          .multi()
          .del(tokenKey)
          .del(alpacaKey)
          .exec();

        console.log(`User data removed for ${email}`);
      });
    } catch (error) {
      console.error('Error removing user data with retries:', error);
      throw error;
    }
  }
} 