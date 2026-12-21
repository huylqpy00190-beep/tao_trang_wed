import 'dotenv/config';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import cors from 'cors';
import apiRoutes from './routes/index.js';
import { resolveTenant } from './middlewares/tenant.middleware.js';
import { verifyDatabaseConnection } from './config/database.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT || process.env.BACKEND_PORT || 4000);

const allowedOrigins = process.env.CORS_ORIGIN
  ? process.env.CORS_ORIGIN.split(',').map((o) => o.trim()).filter(Boolean)
  : [];

app.use(
  cors({
    origin(origin, callback) {
      if (!origin || allowedOrigins.length === 0 || allowedOrigins.includes('*')) {
        return callback(null, true);
      }
      if (
        allowedOrigins.includes(origin) ||
        /^https?:\/\/([a-z0-9-]+\.)*trycloudflare\.com$/i.test(origin) ||
        /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/i.test(origin)
      ) {
        return callback(null, true);
      }
      return callback(null, false);
    },
    credentials: true,
  })
);
app.use(express.json({ limit: '15mb' }));
app.use(resolveTenant);

// Phục vụ file ảnh tĩnh đã upload tại http://localhost:4000/uploads/...
app.use('/uploads', express.static(path.join(__dirname, '../uploads')));

// Mount toàn bộ REST API dưới tiền tố /api
app.use('/api', apiRoutes);

// 404 Route Handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Không tìm thấy API endpoint: ${req.method} ${req.originalUrl}`,
  });
});

// Global Error Handler
app.use((err, _req, res, _next) => {
  console.error('[Backend Error]', err);

  if (err.code === 'ER_DUP_ENTRY') {
    return res.status(409).json({
      success: false,
      message: 'Dữ liệu bị trùng lặp (subdomain, custom_domain hoặc slug trang đã tồn tại).',
    });
  }

  return res.status(err.status || 500).json({
    success: false,
    message: err.message || 'Lỗi máy chủ nội bộ.',
  });
});

app.listen(PORT, async () => {
  console.log(`[Backend] API Server đang chạy tại http://localhost:${PORT}`);
  await verifyDatabaseConnection();
});
