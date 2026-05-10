import { Router } from 'express';
import { register, sendOtp, verifyOtp, login, getUserOrders } from '../controllers/userController.js';
import userMiddleware from '../middleware/userMiddleware.js';

const router = Router();

router.post('/register',   register);
router.post('/send-otp',   sendOtp);
router.post('/verify-otp', verifyOtp);
router.post('/login',      login);
router.get('/orders',      userMiddleware, getUserOrders);

export default router;
