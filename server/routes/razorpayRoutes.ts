
import express from 'express';
import { createOrder, verifyPayment, getDonationHistory, getNgoDonationHistory } from '../controllers/razorpayController';
import { protect } from '../middleware/authMiddleware';

const router = express.Router();

router.post('/order', protect, createOrder);
router.post('/verify', protect, verifyPayment);
router.get('/donations', protect, getDonationHistory);
router.get('/ngo-donations', protect, getNgoDonationHistory);

export default router;
