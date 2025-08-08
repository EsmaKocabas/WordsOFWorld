const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const { Pool } = require('pg');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// PostgreSQL connection
const pool = new Pool({
  connectionString: process.env.DATABASE_URL || 'postgresql://worduser:wordpass123@localhost:5432/wordsofworld',
  ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false } : false
});

// Test database connection
pool.query('SELECT NOW()', (err, res) => {
  if (err) {
    console.error('Database connection failed:', err.message);
  } else {
    console.log('Database connected successfully');
  }
});

// Middleware
app.use(helmet());
app.use(cors());
app.use(express.json());

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100 // limit each IP to 100 requests per windowMs
});
app.use(limiter);

// Routes
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Words of World API is running' });
});

app.get('/api/word', async (req, res) => {
  try {
    const { category, difficulty } = req.query;
    console.log('API Request - Category:', category, 'Difficulty:', difficulty);
    
    let query = 'SELECT w.word, w.difficulty_level, w.hint, c.name as category FROM words w JOIN categories c ON w.category_id = c.id';
    let params = [];
    
    if (category) {
      query += ' WHERE c.name = $1';
      params.push(category);
      console.log('Filtering by category:', category);
    }
    
    if (difficulty) {
      query += category ? ' AND w.difficulty_level = $2' : ' WHERE w.difficulty_level = $1';
      params.push(parseInt(difficulty));
      console.log('Filtering by difficulty:', difficulty);
    }
    
    query += ' ORDER BY RANDOM() LIMIT 1';
    console.log('Final query:', query);
    console.log('Query parameters:', params);
    
    const result = await pool.query(query, params);
    
    if (result.rows.length === 0) {
      // Fallback to sample words if database is empty
      const sampleWords = [
        'WORDSOFWORLD', 'REACT', 'JAVASCRIPT', 'POSTGRESQL', 'DOCKER',
        'EXPRESS', 'NODEJS', 'TYPESCRIPT', 'MONGODB', 'REDIS'
      ];
      const randomWord = sampleWords[Math.floor(Math.random() * sampleWords.length)];
      
      res.json({ 
        word: randomWord,
        length: randomWord.length,
        category: 'Technology',
        difficulty_level: 2,
        hint: 'Bu kelime hakkında ipucu bulunmuyor.'
      });
    } else {
      const word = result.rows[0];
      res.json({ 
        word: word.word,
        length: word.word.length,
        category: word.category,
        difficulty_level: word.difficulty_level,
        hint: word.hint || 'Bu kelime hakkında ipucu bulunmuyor.'
      });
    }
  } catch (error) {
    console.error('Error fetching word:', error);
    res.status(500).json({ error: 'Failed to get random word' });
  }
});

app.get('/api/words', async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT w.word, w.difficulty_level, c.name as category 
      FROM words w 
      JOIN categories c ON w.category_id = c.id 
      ORDER BY w.word
    `);
    
    res.json({ 
      words: result.rows,
      count: result.rows.length
    });
  } catch (error) {
    console.error('Error fetching words:', error);
    res.status(500).json({ error: 'Failed to get words list' });
  }
});

app.get('/api/categories', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM categories ORDER BY name');
    res.json(result.rows);
  } catch (error) {
    console.error('Error fetching categories:', error);
    res.status(500).json({ error: 'Failed to get categories' });
  }
});

app.post('/api/game-stats', async (req, res) => {
  try {
    const { player_name, word, won, wrong_guesses, correct_guesses, game_duration } = req.body;
    
    // Find word_id
    const wordResult = await pool.query('SELECT id FROM words WHERE word = $1', [word]);
    const word_id = wordResult.rows.length > 0 ? wordResult.rows[0].id : null;
    
    const result = await pool.query(`
      INSERT INTO game_stats (player_name, word_id, won, wrong_guesses, correct_guesses, game_duration)
      VALUES ($1, $2, $3, $4, $5, $6)
      RETURNING *
    `, [player_name, word_id, won, wrong_guesses, correct_guesses, game_duration]);
    
    res.json(result.rows[0]);
  } catch (error) {
    console.error('Error saving game stats:', error);
    res.status(500).json({ error: 'Failed to save game stats' });
  }
});

app.get('/api/leaderboard', async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT player_name, 
             COUNT(*) as games_played,
             SUM(CASE WHEN won THEN 1 ELSE 0 END) as games_won,
             AVG(CASE WHEN won THEN 1.0 ELSE 0.0 END) * 100 as win_rate
      FROM game_stats 
      GROUP BY player_name 
      ORDER BY win_rate DESC, games_won DESC 
      LIMIT 10
    `);
    
    res.json(result.rows);
  } catch (error) {
    console.error('Error fetching leaderboard:', error);
    res.status(500).json({ error: 'Failed to get leaderboard' });
  }
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📡 API available at http://localhost:${PORT}/api`);
  console.log(`🗄️ Database: ${process.env.DATABASE_URL || 'postgresql://worduser:wordpass123@localhost:5432/wordsofworld'}`);
});
