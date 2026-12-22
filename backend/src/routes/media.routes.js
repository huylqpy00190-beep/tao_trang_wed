import { Router } from 'express';
import { mediaController } from '../controllers/media.controller.js';
import { uploadSingleImage } from '../middlewares/upload.middleware.js';
import { requireAuth } from '../middlewares/auth.middleware.js';

const router = Router();

router.get('/', requireAuth, mediaController.listMedia);
router.post('/', requireAuth, mediaController.addMediaByUrl);
router.post('/upload', requireAuth, uploadSingleImage, mediaController.uploadMediaFile);
router.post('/url', requireAuth, mediaController.addMediaByUrl);
router.post('/deduplicate', requireAuth, mediaController.deduplicateMediaEndpoint);
router.delete('/:id', requireAuth, mediaController.deleteMedia);

export default router;
