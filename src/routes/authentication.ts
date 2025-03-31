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

    } finally {
      connection.release();
    }
  } catch (error) {
    console.error('Database error:', error);
    return res.status(500).json({ error: 'Internal server error' });
  }
});

router.post('/store-token', async (req, res) => {
  const { email, token, alpacaId } = req.body;

  if (!email || !token || !alpacaId) {
    return res.status(400).json({ error: 'Email, token, and alpacaId are required' });
  }

  try {
    const redisService = RedisService.getInstance();
    await redisService.storeUserData(email, token, alpacaId);
    
    res.json({ 
      success: true, 
      message: 'User data stored successfully',
      ttl: redisService['TOKEN_TTL']
    });
  } catch (error) {
    console.error('Error storing user data:', error);
    res.status(500).json({ error: 'Failed to store user data' });
  }
});

router.get('/token/:email', async (req, res) => {
  const { email } = req.params;

  if (!email) {
    return res.status(400).json({ error: 'Email is required' });
  }

  try {
    const redisService = RedisService.getInstance();
    const token = await redisService.getTokenForUser(email);
    const alpacaId = await redisService.getAlpacaIdForUser(email);
    
    if (!token || !alpacaId) {
      return res.status(404).json({ error: 'User data not found' });
    }

    res.json({ 
      success: true, 
      token,
      alpacaId
    });
  } catch (error) {
    console.error('Error retrieving user data:', error);
    res.status(500).json({ error: 'Failed to retrieve user data' });
  }
});

export default router;
