import { Router } from 'express';
import { createOrder, verify, codOrder } from '../controllers/paymentController.js';

const router = Router();

router.post('/create-order', createOrder);
router.post('/verify', verify);
router.post('/cod', codOrder);

export default router;
