import express from 'express';
import { getAllNgos, getNgoById } from '../controllers/publicController';

const router = express.Router();

router.get('/', getAllNgos);
router.get('/:id', getNgoById);

export default router;
