import Redis from 'ioredis';
import fs from 'fs';
import crypto from 'crypto';

interface JWTPayload {
  iss?: string;
  sub?: string;
  aud?: string | string[];
  exp?: number;
  nbf?: number;
  iat?: number;
  jti?: string;
  azp?: string;
  scope?: string;
}

export class RedisService {
  private static instance: RedisService;
  private client: Redis;
  private readonly TOKEN_TTL = 60; //15 minutes 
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

  private decodeJWT(token: string): JWTPayload {
    try {
      const base64Payload = token.split('.')[1];
      const payload = Buffer.from(base64Payload, 'base64').toString('utf8');
      return JSON.parse(payload);
    } catch (error) {
      console.error('Error decoding JWT:', error);
      return {};
    }
  }

  private hashToken(token: string): string {
    // Decode the JWT to get unique identifiers
    const payload = this.decodeJWT(token);
    
    // Create a unique string using all available claims that could make the token unique
    const uniqueString = JSON.stringify({
      exp: payload.exp,      // Expiration time
      iat: payload.iat,      // Issued at time
      sub: payload.sub,      // Subject (user ID)
      azp: payload.azp,      // Authorized party
      scope: payload.scope   // Token scope
    });

    // Also include the raw token in the hash to ensure absolute uniqueness
    return crypto.createHash('sha256').update(uniqueString + token).digest('hex');
  }

  private getAlpacaMapKey(token: string): string {
    const hashedToken = this.hashToken(token);
    console.log('[Debug] Creating Redis key for token with exp:', this.decodeJWT(token).exp);
    return `auth:map:${hashedToken}`;
  }

  private getUserMapKey(email: string): string {
    return `user:map:${email}`;
  }

  public async storeTokenMapping(token: string, alpacaId: string, email?: string): Promise<void> {
    try {
      await this.retryOperation(async () => {
        const mapKey = this.getAlpacaMapKey(token);

        // Store token->alpaca_id mapping with TTL
        const result = await this.client
          .multi()
          .set(mapKey, alpacaId)
          .expire(mapKey, this.TOKEN_TTL)
          .exec();

        if (!result) {
          throw new Error('Failed to store token mapping in Redis');
        }

        // If email is provided, store a permanent user->alpaca_id mapping
        if (email) {
          const userMapKey = this.getUserMapKey(email);
          await this.client.set(userMapKey, alpacaId);
          console.log('Permanent user mapping stored successfully');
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
        // First check if key exists and get its TTL
        const ttl = await this.client.ttl(key);
        
        // If TTL is -2, key doesn't exist
        // If TTL is -1, key exists but has no expiry (shouldn't happen for tokens)
        // If TTL is 0, key is about to expire
        // If TTL > 0, key exists and is valid
        if (ttl <= 0) {
          // Cleanup expired key if it exists
          if (ttl !== -2) {
            await this.client.del(key);
          }
          return null;
        }

        // Only get the alpaca_id if TTL is valid
        const alpacaId = await this.client.get(key);
        if (alpacaId) {
          console.log('Valid token mapping retrieved successfully');
        }
        return alpacaId;
      });
    } catch (error) {
      console.error('Error retrieving alpaca ID with retries:', error);
      throw error;
    }
  }

  public async getAlpacaIdFromEmail(email: string): Promise<string | null> {
    const key = this.getUserMapKey(email);
    try {
      return await this.retryOperation(async () => {
        const alpacaId = await this.client.get(key);
        if (alpacaId) {
          console.log('User mapping retrieved successfully');
        }
        return alpacaId;
      });
    } catch (error) {
      console.error('Error retrieving user alpaca ID with retries:', error);
      throw error;
    }
  }

  public async getAlpacaIdFromSpecificToken(token: string): Promise<string | null> {
    const key = this.getAlpacaMapKey(token);
    try {
      return await this.retryOperation(async () => {
        // First check TTL
        const ttl = await this.client.ttl(key);
        
        // Don't return expired mappings
        if (ttl <= 0) {
          // Cleanup expired key if it exists
          if (ttl !== -2) {
            await this.client.del(key);
          }
          console.log('Token mapping expired or not found');
          return null;
        }

        const alpacaId = await this.client.get(key);
        console.log('Valid token mapping retrieved:', alpacaId ? 'found' : 'not found');
        return alpacaId;
      });
    } catch (error) {
      console.error('Error retrieving specific token alpaca ID:', error);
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