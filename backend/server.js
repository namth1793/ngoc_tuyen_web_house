import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import db from './db/database.js';
import { seed } from './db/seed.js';
import projectsRouter from './routes/projects.js';
import newsRouter from './routes/news.js';
import contactRouter from './routes/contacts.js';
import miscRouter from './routes/misc.js';
import authRouter from './routes/auth.js';
import uploadRouter from './routes/upload.js';
import adminRouter from './routes/admin.js';

const app = express();
const PORT = process.env.PORT || 5002;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Auto-seed on first run
seed(db);

// Public routes
app.use('/api/projects', projectsRouter);
app.use('/api/news', newsRouter);
app.use('/api/contact', contactRouter);
app.use('/api', miscRouter);

// Auth + admin routes
app.use('/api/auth', authRouter);
app.use('/api/upload', uploadRouter);
app.use('/api/admin', adminRouter);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ success: true, message: 'Hoang Kim API is running', timestamp: new Date().toISOString() });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ success: false, message: 'Route not found' });
});

// Error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ success: false, message: 'Internal server error' });
});

app.listen(PORT, () => {
  console.log(`Hoang Kim API running on http://localhost:${PORT}`);
});
