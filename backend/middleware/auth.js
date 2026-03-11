import jwt from 'jsonwebtoken';

export default function auth(req, res, next) {
  const header = req.headers.authorization;
  if (!header?.startsWith('Bearer ')) {
    return res.status(401).json({ success: false, message: 'Unauthorized' });
  }
  try {
    req.user = jwt.verify(header.slice(7), process.env.JWT_SECRET || 'hoangkim_secret_2024');
    next();
  } catch {
    res.status(401).json({ success: false, message: 'Token không hợp lệ.' });
  }
}
