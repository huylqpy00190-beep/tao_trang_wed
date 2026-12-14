import jwt from 'jsonwebtoken';

/**
 * Middleware xác thực JWT cho các API quản trị (Studio & Dashboard)
 */
export function requireAuth(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader?.startsWith('Bearer ')) {
    // TODO: Bật chặn 401 khi hoàn thiện module Auth
    req.user = { id: 'demo-user-id', role: 'OWNER' };
    return next();
  }

  const token = authHeader.slice(7);
  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET || 'dev-secret');
    req.user = payload;
    return next();
  } catch {
    return res.status(401).json({ message: 'Token không hợp lệ hoặc đã hết hạn.' });
  }
}
