import { Router } from 'express';
import { requireAuth } from '../../shared/middleware/auth-guard.js';
import { upload } from '../../shared/middleware/upload.js';
import * as imagesController from './images.controller.js';

export const imagesRouter = Router();

imagesRouter.get('/:id', imagesController.serveAsset);
imagesRouter.post('/', requireAuth, upload.single('file'), imagesController.uploadAsset);
imagesRouter.delete('/:id', requireAuth, imagesController.deleteAsset);
