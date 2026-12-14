import { Router } from 'express';
import { websiteController } from '../controllers/website.controller.js';
import { requireAuth } from '../middlewares/auth.middleware.js';

const router = Router();

// Lấy danh sách trang của website
router.get('/:websiteId', requireAuth, websiteController.listPagesByWebsite);

// Lấy và lưu Normalized AST (nodes_json) theo websiteId & slug (hỗ trợ /home, %2F, shop, %2Fshop...)
router.get('/:websiteId/:slug', requireAuth, websiteController.getPageBySlug);
router.put('/:websiteId/:slug', requireAuth, websiteController.upsertPageBySlug);
router.delete('/:websiteId/:slug', requireAuth, websiteController.deletePageBySlug);

export default router;
