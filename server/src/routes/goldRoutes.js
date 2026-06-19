import { Router } from 'express';
import { getPrice, calculatePrice } from '../controllers/goldController.js';

const router = Router();
router.get('/api/gold/price', getPrice);
router.post('/api/gold/calculate', calculatePrice);

export default router;
