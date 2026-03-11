import { Router } from 'express';
import db from '../db/database.js';

const router = Router();

// GET /api/news - list all news
router.get('/', (req, res) => {
  try {
    const { category } = req.query;
    let query = 'SELECT * FROM news WHERE 1=1';
    const params = [];

    if (category) {
      query += ' AND category = ?';
      params.push(category);
    }

    query += ' ORDER BY published_at DESC';
    const news = db.prepare(query).all(...params);
    res.json({ success: true, data: news });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// GET /api/news/:slug - single article
router.get('/:slug', (req, res) => {
  try {
    const article = db.prepare('SELECT * FROM news WHERE slug = ?').get(req.params.slug);
    if (!article) {
      return res.status(404).json({ success: false, message: 'Article not found' });
    }
    const related = db.prepare(
      'SELECT * FROM news WHERE id != ? ORDER BY published_at DESC LIMIT 3'
    ).all(article.id);
    res.json({ success: true, data: article, related });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

export default router;
