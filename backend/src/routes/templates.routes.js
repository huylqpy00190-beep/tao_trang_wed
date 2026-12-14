import { Router } from 'express';
import { templatesController } from '../controllers/templates.controller.js';
import { requireAuth } from '../middlewares/auth.middleware.js';

const router = Router();

router.get('/', requireAuth, templatesController.listTemplates);
router.post('/', requireAuth, templatesController.createCustomTemplate);
router.post('/:templateId/apply', requireAuth, templatesController.applyTemplate);
router.delete('/:id', requireAuth, templatesController.deleteCustomTemplate);

export default router;
