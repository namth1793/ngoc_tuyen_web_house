import { Router } from 'express';
import db from '../db/database.js';

const router = Router();

// GET /api/testimonials
router.get('/testimonials', (req, res) => {
  try {
    const testimonials = db.prepare('SELECT * FROM testimonials ORDER BY id ASC').all();
    res.json({ success: true, data: testimonials });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// GET /api/faqs
router.get('/faqs', (req, res) => {
  try {
    const faqs = db.prepare('SELECT * FROM faqs ORDER BY order_num ASC').all();
    res.json({ success: true, data: faqs });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

export default router;
