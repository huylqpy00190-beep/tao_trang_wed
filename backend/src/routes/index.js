import { Router } from 'express';
import businessRoutes from './business.routes.js';
import pageRoutes from './page.routes.js';
import websiteRoutes from './website.routes.js';
import mediaRoutes from './media.routes.js';
import templatesRoutes from './templates.routes.js';
import { publishController } from '../controllers/publish.controller.js';
import { pool } from '../config/database.js';

const router = Router();

// Health check kiểm tra luôn kết nối MySQL
router.get('/health', async (_req, res) => {
  try {
    await pool.query('SELECT 1');
    return res.json({
      status: 'ok',
      database: 'connected',
      service: 'web-builder-backend',
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    return res.status(503).json({
      status: 'degraded',
      database: 'disconnected',
      error: error.message,
      timestamp: new Date().toISOString(),
    });
  }
});

// Public endpoints phục vụ website đã xuất bản / xem trước theo subdomain & slug
router.get('/public/site', publishController.getPublishedSite);
router.get('/public/site/:subdomain', publishController.getPublishedSite);
router.get('/public/site/:subdomain/:slug', publishController.getPublishedSite);

// Core Studio & Dashboard CRUD Routes
router.use('/business', businessRoutes);
router.use('/pages', pageRoutes);
router.use('/websites', websiteRoutes);
router.use('/media', mediaRoutes);
router.use('/templates', templatesRoutes);

export default router;
