import express from 'express';
import mysql from 'mysql2/promise';
import cors from 'cors';
import crypto from 'crypto';
import { RedisService } from '../services/redisService';

export const router = express.Router();

router.use(cors());
router.use(express.json());

const pool = mysql.createPool({
  host: 'engine_mariadb',
  user: 'trading_user',
  password: 'trading_password',
  database: 'trading_db',
  waitForConnections: true,
  connectionLimit: 15,
  queueLimit: 0
});

const hashToken = (token: string): string => {
  return crypto.createHash('sha256').update(token).digest('hex');
};

router.post('/check-or-create', async (req, res) => {
  const { email } = req.body;

  if (!email) {
    return res.status(400).json({ error: 'Email is required' });
  }

  try {
    const connection = await pool.getConnection();
    
    try {
      // Check if user exists
      const [rows] = await connection.execute(
        'SELECT username, alpaca_id FROM users WHERE username = ?',
        [email]
      ) as [any[], any];

      if (rows.length > 0) {
        console.log('User login successful:', email);
        return res.json({ 
          success: true, 
          message: 'User login successful',
          alpacaId: rows[0].alpaca_id
        });
      }

      // User doesn't exist, create new user with just email until we can get KYC approval from Alpaca and insert their alpaca_id
      const [result] = await connection.execute(
        'INSERT INTO users (username) VALUES (?)',
        [email]
      ) as [any, any];

      console.log('New user created:', email);
      return res.json({
        success: true,
        message: 'User created successfully',
        alpacaId: null
      });

    } finally {
      connection.release();
    }
  } catch (error) {
    console.error('Database error:', error);
    return res.status(500).json({ error: 'Internal server error' });
  }
});

router.post('/store-token', async (req, res) => {
  const { token, alpacaId } = req.body;

  if (!token || !alpacaId) {
    return res.status(400).json({ error: 'Token and alpacaId are required' });
  }

  try {
    const redisService = RedisService.getInstance();
    await redisService.storeTokenMapping(token, alpacaId);
    
    res.json({ 
      success: true, 
      message: 'Token mapping stored successfully',
      ttl: redisService['TOKEN_TTL']
    });
  } catch (error) {
    console.error('Error storing token mapping:', error);
    res.status(500).json({ error: 'Failed to store token mapping' });
  }
});

router.post('/remove-token', async (req, res) => {
  const { token } = req.body;

  if (!token) {
    return res.status(400).json({ error: 'Token is required' });
  }

  try {
    const redisService = RedisService.getInstance();
    await redisService.removeTokenMapping(token);
    
    res.json({ 
      success: true, 
      message: 'Token mapping removed successfully'
    });
  } catch (error) {
    console.error('Error removing token mapping:', error);
    res.status(500).json({ error: 'Failed to remove token mapping' });
  }
});

router.get('/alpaca-id', async (req, res) => {
  const authHeader = req.headers.authorization;
  
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Bearer token is required' });
  }

  const token = authHeader.split(' ')[1];

  try {
    const redisService = RedisService.getInstance();
    const alpacaId = await redisService.getAlpacaIdFromToken(token);
    
    if (!alpacaId) {
      return res.status(404).json({ error: 'Alpaca ID not found for token' });
    }

    res.json({ 
      success: true, 
      alpacaId
    });
  } catch (error) {
    console.error('Error retrieving alpaca ID:', error);
    res.status(500).json({ error: 'Failed to retrieve alpaca ID' });
  }
});

export default router;
