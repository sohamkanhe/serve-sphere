import express from 'express';
import { loginNgo, getNgoProfile, updateNgoProfile } from '../controllers/ngoController';
import { protect } from '../middleware/authMiddleware';

const router = express.Router();

router.post('/login', loginNgo);
router.get('/profile', protect, getNgoProfile);
router.put('/profile', protect, updateNgoProfile);

export default router;
