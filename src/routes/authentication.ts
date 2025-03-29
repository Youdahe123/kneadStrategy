import express from 'express';
import mysql from 'mysql2/promise';
import cors from 'cors';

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
  

export default router;
