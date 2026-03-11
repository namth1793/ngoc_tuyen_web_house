import { Router } from 'express';
import db from '../db/database.js';

const router = Router();

// POST /api/contact - save contact form
router.post('/', (req, res) => {
  try {
    const { name, phone, email, message } = req.body;
    if (!name) {
      return res.status(400).json({ success: false, message: 'Vui lòng nhập họ tên.' });
    }
    const result = db.prepare(`
      INSERT INTO contacts (name, phone, email, message)
      VALUES (?, ?, ?, ?)
    `).run(name, phone || null, email || null, message || null);

    res.status(201).json({
      success: true,
      message: 'Cảm ơn bạn đã liên hệ! Chúng tôi sẽ phản hồi trong vòng 24 giờ.',
      id: result.lastInsertRowid
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

export default router;
