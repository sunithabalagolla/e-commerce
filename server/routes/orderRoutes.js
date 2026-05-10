import { Router } from 'express';
import { getAll } from '../controllers/orderController.js';
import authMiddleware from '../middleware/authMiddleware.js';

const router = Router();

router.get('/', authMiddleware, getAll);

export default router;
