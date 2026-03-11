import { Router } from 'express';
import db from '../db/database.js';
import auth from '../middleware/auth.js';

const router = Router();
router.use(auth);

function slugify(str) {
  if (!str) return '';
  return str
    .toLowerCase()
    .replace(/à|á|ạ|ả|ã|â|ầ|ấ|ậ|ẩ|ẫ|ă|ằ|ắ|ặ|ẳ|ẵ/g, 'a')
    .replace(/è|é|ẹ|ẻ|ẽ|ê|ề|ế|ệ|ể|ễ/g, 'e')
    .replace(/ì|í|ị|ỉ|ĩ/g, 'i')
    .replace(/ò|ó|ọ|ỏ|õ|ô|ồ|ố|ộ|ổ|ỗ|ơ|ờ|ớ|ợ|ở|ỡ/g, 'o')
    .replace(/ù|ú|ụ|ủ|ũ|ư|ừ|ứ|ự|ử|ữ/g, 'u')
    .replace(/ỳ|ý|ỵ|ỷ|ỹ/g, 'y')
    .replace(/đ/g, 'd')
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
}

// ===== STATS =====
router.get('/stats', (req, res) => {
  try {
    res.json({
      success: true,
      data: {
        projects: db.prepare('SELECT COUNT(*) as c FROM projects').get().c,
        news: db.prepare('SELECT COUNT(*) as c FROM news').get().c,
        testimonials: db.prepare('SELECT COUNT(*) as c FROM testimonials').get().c,
        faqs: db.prepare('SELECT COUNT(*) as c FROM faqs').get().c,
        contacts: db.prepare('SELECT COUNT(*) as c FROM contacts').get().c,
      },
    });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// ===== PROJECTS =====
router.get('/projects', (req, res) => {
  try {
    const rows = db.prepare('SELECT * FROM projects ORDER BY created_at DESC').all();
    res.json({
      success: true,
      data: rows.map(p => ({ ...p, images: p.images ? JSON.parse(p.images) : [], featured: Boolean(p.featured) })),
    });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

router.post('/projects', (req, res) => {
  try {
    const { title, slug, category, client, location, area, year, description, cover_image, images, featured } = req.body;
    const finalSlug = slug || slugify(title);
    const result = db.prepare(
      'INSERT INTO projects (title,slug,category,client,location,area,year,description,cover_image,images,featured) VALUES (?,?,?,?,?,?,?,?,?,?,?)'
    ).run(title, finalSlug, category, client || null, location || null, area || null, year || null,
      description || null, cover_image || null, JSON.stringify(images || []), featured ? 1 : 0);
    res.status(201).json({ success: true, id: result.lastInsertRowid });
  } catch (err) {
    if (err.message?.includes('UNIQUE')) return res.status(400).json({ success: false, message: 'Slug đã tồn tại.' });
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

router.put('/projects/:id', (req, res) => {
  try {
    const { title, slug, category, client, location, area, year, description, cover_image, images, featured } = req.body;
    db.prepare(
      'UPDATE projects SET title=?,slug=?,category=?,client=?,location=?,area=?,year=?,description=?,cover_image=?,images=?,featured=? WHERE id=?'
    ).run(title, slug, category, client || null, location || null, area || null, year || null,
      description || null, cover_image || null, JSON.stringify(images || []), featured ? 1 : 0, req.params.id);
    res.json({ success: true });
  } catch (err) {
    if (err.message?.includes('UNIQUE')) return res.status(400).json({ success: false, message: 'Slug đã tồn tại.' });
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

router.delete('/projects/:id', (req, res) => {
  try {
    db.prepare('DELETE FROM projects WHERE id=?').run(req.params.id);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// ===== NEWS =====
router.get('/news', (req, res) => {
  try {
    const rows = db.prepare('SELECT * FROM news ORDER BY published_at DESC').all();
    res.json({ success: true, data: rows });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

router.post('/news', (req, res) => {
  try {
    const { title, slug, excerpt, content, cover_image, category, published_at } = req.body;
    const finalSlug = slug || slugify(title);
    const result = db.prepare(
      'INSERT INTO news (title,slug,excerpt,content,cover_image,category,published_at) VALUES (?,?,?,?,?,?,?)'
    ).run(title, finalSlug, excerpt || null, content || null, cover_image || null,
      category || 'general', published_at || new Date().toISOString().slice(0, 10));
    res.status(201).json({ success: true, id: result.lastInsertRowid });
  } catch (err) {
    if (err.message?.includes('UNIQUE')) return res.status(400).json({ success: false, message: 'Slug đã tồn tại.' });
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

router.put('/news/:id', (req, res) => {
  try {
    const { title, slug, excerpt, content, cover_image, category, published_at } = req.body;
    db.prepare(
      'UPDATE news SET title=?,slug=?,excerpt=?,content=?,cover_image=?,category=?,published_at=? WHERE id=?'
    ).run(title, slug, excerpt || null, content || null, cover_image || null, category, published_at, req.params.id);
    res.json({ success: true });
  } catch (err) {
    if (err.message?.includes('UNIQUE')) return res.status(400).json({ success: false, message: 'Slug đã tồn tại.' });
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

router.delete('/news/:id', (req, res) => {
  try {
    db.prepare('DELETE FROM news WHERE id=?').run(req.params.id);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// ===== TESTIMONIALS =====
router.get('/testimonials', (req, res) => {
  try {
    res.json({ success: true, data: db.prepare('SELECT * FROM testimonials ORDER BY id ASC').all() });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

router.post('/testimonials', (req, res) => {
  try {
    const { name, role, content, avatar, rating } = req.body;
    const result = db.prepare(
      'INSERT INTO testimonials (name,role,content,avatar,rating) VALUES (?,?,?,?,?)'
    ).run(name, role || null, content || null, avatar || null, rating || 5);
    res.status(201).json({ success: true, id: result.lastInsertRowid });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

router.put('/testimonials/:id', (req, res) => {
  try {
    const { name, role, content, avatar, rating } = req.body;
    db.prepare('UPDATE testimonials SET name=?,role=?,content=?,avatar=?,rating=? WHERE id=?')
      .run(name, role || null, content || null, avatar || null, rating || 5, req.params.id);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

router.delete('/testimonials/:id', (req, res) => {
  try {
    db.prepare('DELETE FROM testimonials WHERE id=?').run(req.params.id);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// ===== FAQS =====
router.get('/faqs', (req, res) => {
  try {
    res.json({ success: true, data: db.prepare('SELECT * FROM faqs ORDER BY order_num ASC').all() });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

router.post('/faqs', (req, res) => {
  try {
    const { question, answer, order_num } = req.body;
    const result = db.prepare('INSERT INTO faqs (question,answer,order_num) VALUES (?,?,?)')
      .run(question, answer, order_num ?? 0);
    res.status(201).json({ success: true, id: result.lastInsertRowid });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

router.put('/faqs/:id', (req, res) => {
  try {
    const { question, answer, order_num } = req.body;
    db.prepare('UPDATE faqs SET question=?,answer=?,order_num=? WHERE id=?')
      .run(question, answer, order_num ?? 0, req.params.id);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

router.delete('/faqs/:id', (req, res) => {
  try {
    db.prepare('DELETE FROM faqs WHERE id=?').run(req.params.id);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// ===== CONTACTS =====
router.get('/contacts', (req, res) => {
  try {
    res.json({ success: true, data: db.prepare('SELECT * FROM contacts ORDER BY created_at DESC').all() });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

router.delete('/contacts/:id', (req, res) => {
  try {
    db.prepare('DELETE FROM contacts WHERE id=?').run(req.params.id);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

export default router;
