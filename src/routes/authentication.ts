import express from 'express';
import mysql from 'mysql2/promise';
import cors from 'cors';
import { RedisService } from '../services/redisService';
import jwt from 'jsonwebtoken';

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
    // Debug: Log token contents
    const decodedToken = jwt.decode(token);
    console.log('[Debug] Token contents:', JSON.stringify(decodedToken, null, 2));
    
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

router.post('/get-old-token-mapping', async (req, res) => {
  const { token } = req.body;

  if (!token) {
    return res.status(400).json({ error: 'Token is required' });
  }

  try {
    const redisService = RedisService.getInstance();
    const alpacaId = await redisService.getAlpacaIdFromSpecificToken(token);
    
    if (!alpacaId) {
      return res.status(404).json({ 
        success: false,
        error: 'No mapping found for token'
      });
    }

    res.json({ 
      success: true, 
      alpacaId
    });
  } catch (error) {
    console.error('Error getting old token mapping:', error);
    res.status(500).json({ error: 'Failed to get token mapping' });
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
    return res.status(401).json({ error: 'Authentication required' });
  }

  const token = authHeader.split(' ')[1];
  const redisService = RedisService.getInstance();

  try {
    console.log('\n[DEBUG] Starting alpaca_id resolution for token...');
    
    // First try to get alpaca_id from current token
    let alpacaId = await redisService.getAlpacaIdFromToken(token);
    console.log('[DEBUG] Direct token mapping result:', {
      found: !!alpacaId,
      alpacaId: alpacaId || 'not found'
    });
    
    if (!alpacaId) {
      // Decode token to get email
      const decodedToken = jwt.decode(token) as any;
      const email = decodedToken?.email;

      if (!email) {
        console.log('[DEBUG] No email found in token');
        return res.status(401).json({ error: 'Authentication required' });
      }

      console.log('[DEBUG] Attempting permanent user mapping lookup for email:', email);
      
      // Try to get alpaca_id from permanent user mapping first
      alpacaId = await redisService.getAlpacaIdFromEmail(email);
      console.log('[DEBUG] Permanent user mapping result:', {
        found: !!alpacaId,
        alpacaId: alpacaId || 'not found'
      });

      // If not in permanent mapping, fall back to database
      if (!alpacaId) {
        console.log('[DEBUG] Falling back to database lookup');
        const connection = await pool.getConnection();
        
        try {
          // Look up user by email
          const [users] = await connection.execute(
            'SELECT username, alpaca_id FROM users WHERE username = ?',
            [email]
          ) as [any[], any];

          if (users.length > 0 && users[0].alpaca_id) {
            alpacaId = users[0].alpaca_id;
            console.log('[DEBUG] Database lookup result:', {
              found: true,
              alpacaId
            });
            
            // Store both token mapping and permanent user mapping
            if (alpacaId) {
              await redisService.storeTokenMapping(token, alpacaId, email);
              console.log('[DEBUG] Stored new mappings in Redis');
            }
          } else {
            console.log('[DEBUG] User not found in database or no alpaca_id');
          }
        } finally {
          connection.release();
        }
      } else {
        // If found in permanent mapping, just store the token mapping
        if (alpacaId) {
          await redisService.storeTokenMapping(token, alpacaId);
          console.log('[DEBUG] Stored token mapping from permanent user mapping');
        }
      }
    }

    if (!alpacaId) {
      console.log('[DEBUG] No alpaca_id found through any method');
      return res.status(404).json({ 
        success: false,
        error: 'Account setup required' 
      });
    }

    console.log('[DEBUG] Final resolution successful:', {
      alpacaId,
      source: alpacaId ? 'Found' : 'Not Found'
    });

    res.json({ 
      success: true, 
      alpacaId
    });
  } catch (error) {
    console.error('[DEBUG] Error in alpaca_id resolution:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;
