import { Router } from 'express';
import { businessController } from '../controllers/business.controller.js';
import { requireAuth } from '../middlewares/auth.middleware.js';

const router = Router();

router.get('/', requireAuth, businessController.listBusinesses);
router.post('/', requireAuth, businessController.createBusiness);
router.get('/:id', requireAuth, businessController.getBusinessById);
router.put('/:id', requireAuth, businessController.updateBusiness);

export default router;
