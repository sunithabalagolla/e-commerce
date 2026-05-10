import { Router } from 'express';
import { getAll, getById, create, update, remove } from '../controllers/productController.js';
import authMiddleware from '../middleware/authMiddleware.js';
import { uploadSingle } from '../middleware/uploadMiddleware.js';

const router = Router();

// Public
router.get('/', getAll);
router.get('/:id', getById);

// Admin protected
router.post('/', authMiddleware, uploadSingle('image'), create);
router.put('/:id', authMiddleware, uploadSingle('image'), update);
router.delete('/:id', authMiddleware, remove);

export default router;
