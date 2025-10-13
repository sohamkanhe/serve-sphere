import express from 'express';
import { loginNgo, getNgoProfile, updateNgoProfile, updateNgoRazorpayCredentials } from '../controllers/ngoController';
import { protect } from '../middleware/authMiddleware';

const router = express.Router();

router.post('/login', loginNgo);
router.get('/profile', protect, getNgoProfile);
router.put('/profile', protect, updateNgoProfile);
router.put('/razorpay', protect, updateNgoRazorpayCredentials);

export default router;
