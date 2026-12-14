import { Router } from 'express';
import { websiteController } from '../controllers/website.controller.js';
import { publishController } from '../controllers/publish.controller.js';
import { requireAuth } from '../middlewares/auth.middleware.js';

const router = Router();

// Danh sách & Tạo mới Website
router.get('/', requireAuth, websiteController.listWebsites);
router.post('/', requireAuth, websiteController.createWebsite);

// Chi tiết, Cập nhật (PUT/PATCH), Nhân bản & Xóa Website
router.get('/:id', requireAuth, websiteController.getWebsiteById);
router.put('/:id', requireAuth, websiteController.updateWebsite);
router.patch('/:id', requireAuth, websiteController.updateWebsite);
router.post('/:id/duplicate', requireAuth, websiteController.duplicateWebsite);
router.delete('/:id', requireAuth, websiteController.deleteWebsite);

// Xuất bản Website
router.post('/:id/publish', requireAuth, publishController.publishWebsite);

export default router;
