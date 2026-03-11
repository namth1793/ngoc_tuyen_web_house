import { Router } from 'express';
import db from '../db/database.js';

const router = Router();

// GET /api/projects - list all with optional ?category=architecture|interior&featured=true
router.get('/', (req, res) => {
  try {
    const { category, featured } = req.query;
    let query = 'SELECT * FROM projects WHERE 1=1';
    const params = [];

    if (category) {
      query += ' AND category = ?';
      params.push(category);
    }
    if (featured !== undefined) {
      query += ' AND featured = ?';
      params.push(featured === 'true' || featured === '1' ? 1 : 0);
    }

    query += ' ORDER BY featured DESC, created_at DESC';

    const projects = db.prepare(query).all(...params);
    const parsed = projects.map(p => ({
      ...p,
      images: p.images ? JSON.parse(p.images) : [],
      featured: Boolean(p.featured)
    }));

    res.json({ success: true, data: parsed });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// GET /api/projects/:slug - single project detail
router.get('/:slug', (req, res) => {
  try {
    const project = db.prepare('SELECT * FROM projects WHERE slug = ?').get(req.params.slug);
    if (!project) {
      return res.status(404).json({ success: false, message: 'Project not found' });
    }

    const related = db.prepare(
      'SELECT * FROM projects WHERE category = ? AND id != ? ORDER BY featured DESC LIMIT 3'
    ).all(project.category, project.id);

    res.json({
      success: true,
      data: {
        ...project,
        images: project.images ? JSON.parse(project.images) : [],
        featured: Boolean(project.featured)
      },
      related: related.map(p => ({
        ...p,
        images: p.images ? JSON.parse(p.images) : [],
        featured: Boolean(p.featured)
      }))
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

export default router;
