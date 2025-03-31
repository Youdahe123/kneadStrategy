import express from 'express';
import mysql from 'mysql2/promise';
import cors from 'cors';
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
        'SELECT username FROM users WHERE username = ?',
        [email]
      ) as [any[], any];

      if (rows.length > 0) {
        console.log('User login successful:', email);
        return res.json({ success: true, message: 'User login successful' });
      }

      // If user doesn't exist, create new user
      await connection.execute(
        'INSERT INTO users (username) VALUES (?)',
        [email]
      );
      
      console.log('New user created:', email);
      return res.json({ success: true, message: 'New user created' });
    } finally {
      connection.release();
    }
  } catch (error) {
    console.error('Database error:', error);
    return res.status(500).json({ error: 'Internal server error' });
  }
});

router.post('/store-token', async (req, res) => {
  const { email, token } = req.body;

  if (!email || !token) {
    return res.status(400).json({ error: 'Email and token are required' });
  }

  try {
    const redisService = RedisService.getInstance();
    await redisService.storeToken(email, token);
    
    res.json({ 
      success: true, 
      message: 'Token stored successfully',
      ttl: redisService['TOKEN_TTL'] // Access TTL for response
    });
  } catch (error) {
    console.error('Error storing token:', error);
    res.status(500).json({ error: 'Failed to store token' });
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
    
    if (!token) {
      return res.status(404).json({ error: 'Token not found' });
    }

    res.json({ success: true, token });
  } catch (error) {
    console.error('Error retrieving token:', error);
    res.status(500).json({ error: 'Failed to retrieve token' });
  }
});

export default router;
